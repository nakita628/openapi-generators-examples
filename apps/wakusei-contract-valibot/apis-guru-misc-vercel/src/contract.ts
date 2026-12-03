import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ teamId: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.object({
          createdAt: v.optional(v.nullable(v.number())),
          creator: v.optional(v.string()),
          domain: v.optional(v.string()),
          id: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          recordType: v.optional(
            v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ),
          sizeInBytes: v.number(),
          ttl: v.optional(v.number()),
          type: v.optional(v.picklist(['record', 'record-sys'])),
          value: v.optional(v.string()),
        }),
        v.description('List of all edge configs.'),
      ),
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
      v.object({
        teamId: v.optional(v.string()),
        items: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[\\\\w-]+$').test(key)),
            ),
          ),
        ),
        slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
      }),
    )
    .output(
      v.pipe(
        v.object({
          blocking: v.optional(v.boolean()),
          completedAt: v.optional(v.number()),
          conclusion: v.optional(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
          ),
          createdAt: v.optional(v.number()),
          deploymentId: v.optional(v.string()),
          detailsUrl: v.optional(v.string()),
          externalId: v.optional(v.string()),
          id: v.optional(v.string()),
          integrationId: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          output: v.optional(
            v.partial(
              v.object({
                metrics: v.object({
                  CLS: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  FCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  LCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  TBT: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  virtualExperienceScore: v.optional(
                    v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                  ),
                }),
              }),
            ),
          ),
          path: v.optional(v.string()),
          rerequestable: v.optional(v.boolean()),
          sizeInBytes: v.number(),
          startedAt: v.optional(v.number()),
          status: v.optional(v.picklist(['registered', 'running', 'completed'])),
          updatedAt: v.optional(v.number()),
        }),
        v.description('An Edge Config'),
      ),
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
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.object({
          createdAt: v.optional(v.nullable(v.number())),
          creator: v.optional(v.string()),
          domain: v.optional(v.string()),
          id: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          recordType: v.optional(
            v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ),
          sizeInBytes: v.number(),
          ttl: v.optional(v.number()),
          type: v.optional(v.picklist(['record', 'record-sys'])),
          value: v.optional(v.string()),
        }),
        v.description('The EdgeConfig.'),
      ),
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
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
      }),
    )
    .output(
      v.pipe(
        v.object({
          blocking: v.optional(v.boolean()),
          completedAt: v.optional(v.number()),
          conclusion: v.optional(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
          ),
          createdAt: v.optional(v.number()),
          deploymentId: v.optional(v.string()),
          detailsUrl: v.optional(v.string()),
          externalId: v.optional(v.string()),
          id: v.optional(v.string()),
          integrationId: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          output: v.optional(
            v.partial(
              v.object({
                metrics: v.object({
                  CLS: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  FCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  LCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  TBT: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  virtualExperienceScore: v.optional(
                    v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                  ),
                }),
              }),
            ),
          ),
          path: v.optional(v.string()),
          rerequestable: v.optional(v.boolean()),
          sizeInBytes: v.number(),
          startedAt: v.optional(v.number()),
          status: v.optional(v.picklist(['registered', 'running', 'completed'])),
          updatedAt: v.optional(v.number()),
        }),
        v.description('An Edge Config'),
      ),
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
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) })),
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
      v.object({
        edgeConfigId: v.string(),
        edgeConfigItemKey: v.string(),
        teamId: v.optional(v.string()),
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
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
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
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        items: v.array(
          v.union([
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.union([v.literal('create'), v.literal('update'), v.literal('upsert')]),
              value: v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            }),
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.literal('delete'),
            }),
          ]),
        ),
      }),
    )
    .output(v.object({ status: v.string() })),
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
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        label: v.pipe(v.string(), v.maxCodePoints(52)),
      }),
    )
    .output(v.object({ id: v.string(), token: v.string() })),
  getEdgeConfigEdgeConfigIdTokenToken: oc
    .route({
      method: 'GET',
      path: '/edge-config/{edgeConfigId}/token/{token}',
      tags: ['edge-config'],
      summary: 'Get Edge Config token meta data',
      description: 'Return meta data about an Edge Config token.',
      successDescription: 'The EdgeConfig.',
    })
    .input(
      v.object({ edgeConfigId: v.string(), token: v.string(), teamId: v.optional(v.string()) }),
    )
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
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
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
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        tokens: v.array(v.string()),
      }),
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
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The user email.'),
          v.metadata({ examples: ['user@mail.com'] }),
        ),
        tokenName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The desired name for the token. It will be displayed on the user account details.',
            ),
            v.metadata({ examples: ['Your Client App Name'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        securityCode: v.pipe(
          v.string(),
          v.description(
            'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
          ),
          v.metadata({ examples: ['Practical Saola'] }),
        ),
        token: v.pipe(
          v.string(),
          v.description('The token used to verify the user accepted the login request'),
          v.metadata({ examples: ['T1dmvPu36nmyYisXAs7IRzcR'] }),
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
      v.object({
        email: v.optional(v.pipe(v.string(), v.description('Email to verify the login.'))),
        token: v.pipe(
          v.string(),
          v.description('The token returned when the login was requested.'),
        ),
        tokenName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The desired name for the token. It will be displayed on the user account details.',
            ),
            v.metadata({ examples: ['Your Client App Name'] }),
          ),
        ),
        ssoUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('Email address of the authenticated user.'),
          v.metadata({ examples: ['amy@example.com'] }),
        ),
        teamId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
            ),
            v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description('The user authentication token that can be used to perform API requests.'),
          v.metadata({ examples: ['1ioXyz9Ue4xdCYGROet1dlKd'] }),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to get all checks for'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        checks: v.array(
          v.object({
            completedAt: v.optional(v.number()),
            conclusion: v.optional(
              v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
            ),
            createdAt: v.number(),
            detailsUrl: v.optional(v.string()),
            id: v.string(),
            integrationId: v.string(),
            name: v.string(),
            output: v.optional(
              v.partial(
                v.object({
                  metrics: v.object({
                    CLS: v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                    FCP: v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                    LCP: v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                    TBT: v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                    virtualExperienceScore: v.optional(
                      v.object({
                        previousValue: v.optional(v.number()),
                        source: v.literal('web-vitals'),
                        value: v.nullable(v.number()),
                      }),
                    ),
                  }),
                }),
              ),
            ),
            path: v.optional(v.string()),
            rerequestable: v.boolean(),
            startedAt: v.optional(v.number()),
            status: v.picklist(['registered', 'running', 'completed']),
            updatedAt: v.number(),
          }),
        ),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to create the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        teamId: v.optional(v.string()),
        blocking: v.pipe(
          v.boolean(),
          v.description('Whether the check should block a deployment from succeeding'),
          v.metadata({ examples: [true] }),
        ),
        detailsUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('URL to display for further details'),
            v.metadata({ examples: ['http://example.com'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier that can be used as an external reference'),
            v.metadata({ examples: ['1234abc'] }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the check being created'),
          v.metadata({ examples: ['Performance Check'] }),
        ),
        path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Path of the page that is being checked'),
            v.metadata({ examples: ['/'] }),
          ),
        ),
        rerequestable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a user should be able to request for the check to be rerun if it fails',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          blocking: v.boolean(),
          completedAt: v.optional(v.number()),
          conclusion: v.optional(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
          ),
          createdAt: v.number(),
          deploymentId: v.string(),
          detailsUrl: v.optional(v.string()),
          externalId: v.optional(v.string()),
          id: v.string(),
          integrationId: v.string(),
          name: v.string(),
          output: v.optional(
            v.partial(
              v.object({
                metrics: v.object({
                  CLS: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  FCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  LCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  TBT: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  virtualExperienceScore: v.optional(
                    v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                  ),
                }),
              }),
            ),
          ),
          path: v.optional(v.string()),
          rerequestable: v.optional(v.boolean()),
          startedAt: v.optional(v.number()),
          status: v.picklist(['registered', 'running', 'completed']),
          updatedAt: v.number(),
        }),
        v.description('From T, pick a set of properties whose keys are in the union K'),
      ),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to get the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check to fetch'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          createdAt: v.optional(v.nullable(v.number())),
          creator: v.string(),
          domain: v.string(),
          id: v.string(),
          name: v.string(),
          recordType: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ttl: v.optional(v.number()),
          type: v.picklist(['record', 'record-sys']),
          value: v.string(),
        }),
        v.description('From T, pick a set of properties whose keys are in the union K'),
      ),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to update the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check being updated'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        teamId: v.optional(v.string()),
        conclusion: v.optional(
          v.pipe(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped']),
            v.description('The result of the check being run'),
          ),
        ),
        detailsUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('A URL a user may visit to see more information about the check'),
            v.metadata({ examples: ['https://example.com/check/run/1234abc'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier that can be used as an external reference'),
            v.metadata({ examples: ['1234abc'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the check being created'),
            v.metadata({ examples: ['Performance Check'] }),
          ),
        ),
        output: v.optional(
          v.pipe(
            v.partial(
              v.object({
                metrics: v.pipe(
                  v.strictObject({
                    CLS: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Previous Cumulative Layout Shift value to display a delta',
                          ),
                          v.metadata({ examples: [2] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Cumulative Layout Shift value'),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                    FCP: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Previous First Contentful Paint value to display a delta'),
                          v.metadata({ examples: [900] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('First Contentful Paint value'),
                        v.metadata({ examples: [1200] }),
                      ),
                    }),
                    LCP: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Previous Largest Contentful Paint value to display a delta',
                          ),
                          v.metadata({ examples: [1000] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Largest Contentful Paint value'),
                        v.metadata({ examples: [1200] }),
                      ),
                    }),
                    TBT: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Previous Total Blocking Time value to display a delta'),
                          v.metadata({ examples: [3500] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Total Blocking Time value'),
                        v.metadata({ examples: [3000] }),
                      ),
                    }),
                    virtualExperienceScore: v.optional(
                      v.object({
                        previousValue: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                            v.description(
                              'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                            ),
                            v.metadata({ examples: [35] }),
                          ),
                        ),
                        source: v.literal('web-vitals'),
                        value: v.pipe(
                          v.nullable(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                          ),
                          v.description(
                            'The calculated Virtual Experience Score value, between 0 and 100',
                          ),
                          v.metadata({ examples: [30] }),
                        ),
                      }),
                    ),
                  }),
                  v.description('Metrics about the page'),
                ),
              }),
            ),
            v.description('The results of the check Run'),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Path of the page that is being checked'),
            v.metadata({ examples: ['/'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['running', 'completed']),
            v.description('The current status of the check'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          blocking: v.boolean(),
          completedAt: v.optional(v.number()),
          conclusion: v.optional(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
          ),
          createdAt: v.number(),
          deploymentId: v.string(),
          detailsUrl: v.optional(v.string()),
          externalId: v.optional(v.string()),
          id: v.string(),
          integrationId: v.string(),
          name: v.string(),
          output: v.optional(
            v.partial(
              v.object({
                metrics: v.object({
                  CLS: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  FCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  LCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  TBT: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  virtualExperienceScore: v.optional(
                    v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                  ),
                }),
              }),
            ),
          ),
          path: v.optional(v.string()),
          rerequestable: v.optional(v.boolean()),
          startedAt: v.optional(v.number()),
          status: v.picklist(['registered', 'running', 'completed']),
          updatedAt: v.number(),
        }),
        v.description('From T, pick a set of properties whose keys are in the union K'),
      ),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to rerun the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check to rerun'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
  patchV1DomainsRecordsRecordId: oc
    .route({
      method: 'PATCH',
      path: '/v1/domains/records/{recordId}',
      tags: ['dns'],
      summary: 'Update an existing DNS record',
      description: 'Updates an existing DNS record for a domain name.',
    })
    .input(
      v.object({
        recordId: v.pipe(
          v.string(),
          v.description('The id of the DNS record'),
          v.metadata({ examples: ['rec_2qn7pzrx89yxy34vezpd31y9'] }),
        ),
        teamId: v.optional(v.string()),
        mxPriority: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The MX priority value of the DNS record'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the DNS record'),
            v.metadata({ examples: ['example-1'] }),
          ),
        ),
        srv: v.optional(
          v.nullable(
            v.strictObject({
              port: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
              priority: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
              target: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                v.description(''),
                v.metadata({ examples: ['example2.com.'] }),
              ),
              weight: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
            }),
          ),
        ),
        ttl: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(2147483647))),
            v.description('The Time to live (TTL) value of the DNS record'),
            v.metadata({ examples: ['60'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
            ),
            v.description('The type of the DNS record'),
            v.metadata({ examples: ['A'] }),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The value of the DNS record'),
            v.metadata({ examples: ['google.com'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          createdAt: v.optional(v.nullable(v.number())),
          creator: v.string(),
          domain: v.string(),
          id: v.string(),
          name: v.string(),
          recordType: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ttl: v.optional(v.number()),
          type: v.picklist(['record', 'record-sys']),
          value: v.string(),
        }),
        v.description('From T, pick a set of properties whose keys are in the union K'),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description('ID of the configuration to check'),
          v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.pipe(
          v.object({
            completedAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'A timestamp that tells you when the configuration was installed successfully',
                ),
                v.metadata({ examples: [1558531915505] }),
              ),
            ),
            createdAt: v.pipe(
              v.number(),
              v.description('A timestamp that tells you when the configuration was created'),
              v.metadata({ examples: [1558531915505] }),
            ),
            deletedAt: v.optional(
              v.pipe(
                v.nullable(v.number()),
                v.description('A timestamp that tells you when the configuration was updated.'),
                v.metadata({ examples: [1558531915505] }),
              ),
            ),
            disabledAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                ),
                v.metadata({ examples: [1558531915505] }),
              ),
            ),
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the configuration'),
              v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
            ),
            integrationId: v.pipe(
              v.string(),
              v.description('The unique identifier of the app the configuration was created for'),
              v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
            ),
            oauthConfiguration: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
            ownerId: v.pipe(
              v.string(),
              v.description('The user or team ID that owns the configuration'),
              v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
            ),
            projects: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                ),
                v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
              ),
            ),
            removedLogDrainsAt: v.optional(v.number()),
            removedProjectEnvsAt: v.optional(v.number()),
            removedTokensAt: v.optional(v.number()),
            removedWebhooksAt: v.optional(v.number()),
            scopes: v.pipe(
              v.array(v.string()),
              v.description('The resources that are allowed to be accessed by the configuration.'),
              v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
            ),
            scopesQueue: v.optional(
              v.array(
                v.object({
                  confirmedAt: v.optional(v.number()),
                  note: v.string(),
                  requestedAt: v.number(),
                  scopes: v.object({
                    added: v.array(
                      v.picklist([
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
                      ]),
                    ),
                    upgraded: v.array(
                      v.picklist([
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
                      ]),
                    ),
                  }),
                }),
              ),
            ),
            slug: v.pipe(
              v.string(),
              v.description('The slug of the integration the configuration is created for.'),
              v.metadata({ examples: ['slack'] }),
            ),
            source: v.optional(
              v.pipe(
                v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
                v.description(
                  'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                ),
                v.metadata({ examples: ['marketplace'] }),
              ),
            ),
            teamId: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'When the configuration was created for a team, this will show the ID of the team.',
                ),
                v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
              ),
            ),
            type: v.literal('integration-configuration'),
            updatedAt: v.pipe(
              v.number(),
              v.description('A timestamp that tells you when the configuration was updated.'),
              v.metadata({ examples: [1558531915505] }),
            ),
            userId: v.pipe(
              v.string(),
              v.description('The ID of the user that created the configuration.'),
              v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
            ),
          }),
          v.description('Make all properties in T optional'),
        ),
        v.object({
          canConfigureOpenTelemetry: v.optional(v.boolean()),
          completedAt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'A timestamp that tells you when the configuration was installed successfully',
              ),
              v.metadata({ examples: [1558531915505] }),
            ),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description('A timestamp that tells you when the configuration was created'),
            v.metadata({ examples: [1558531915505] }),
          ),
          disabledAt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
              ),
              v.metadata({ examples: [1558531915505] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the configuration'),
            v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
          ),
          integrationId: v.pipe(
            v.string(),
            v.description('The unique identifier of the app the configuration was created for'),
            v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
          ),
          oauthConfiguration: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
              ),
              v.metadata({ examples: [false] }),
            ),
          ),
          ownerId: v.pipe(
            v.string(),
            v.description('The user or team ID that owns the configuration'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
          projectSelection: v.pipe(
            v.picklist(['selected', 'all']),
            v.description(
              'A string representing the permission for projects. Possible values are `all` or `selected`.',
            ),
            v.metadata({ examples: ['all'] }),
          ),
          projects: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
              ),
              v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
            ),
          ),
          scopes: v.pipe(
            v.array(v.string()),
            v.description('The resources that are allowed to be accessed by the configuration.'),
            v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
          ),
          slug: v.pipe(
            v.string(),
            v.description('The slug of the integration the configuration is created for.'),
            v.metadata({ examples: ['slack'] }),
          ),
          source: v.optional(
            v.pipe(
              v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
              v.description(
                'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
              ),
              v.metadata({ examples: ['marketplace'] }),
            ),
          ),
          teamId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'When the configuration was created for a team, this will show the ID of the team.',
              ),
              v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
            ),
          ),
          updatedAt: v.pipe(
            v.number(),
            v.description('A timestamp that tells you when the configuration was updated.'),
            v.metadata({ examples: [1558531915505] }),
          ),
          userId: v.pipe(
            v.string(),
            v.description('The ID of the user that created the configuration.'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
        }),
      ]),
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
    .input(v.object({ id: v.string(), teamId: v.optional(v.string()) })),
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
    .input(v.object({ view: v.picklist(['account', 'project']), teamId: v.optional(v.string()) }))
    .output(
      v.union([
        v.array(
          v.pipe(
            v.object({
              completedAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'A timestamp that tells you when the configuration was installed successfully',
                  ),
                  v.metadata({ examples: [1558531915505] }),
                ),
              ),
              createdAt: v.pipe(
                v.number(),
                v.description('A timestamp that tells you when the configuration was created'),
                v.metadata({ examples: [1558531915505] }),
              ),
              deletedAt: v.optional(
                v.pipe(
                  v.nullable(v.number()),
                  v.description('A timestamp that tells you when the configuration was updated.'),
                  v.metadata({ examples: [1558531915505] }),
                ),
              ),
              disabledAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                  ),
                  v.metadata({ examples: [1558531915505] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('The unique identifier of the configuration'),
                v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
              ),
              integrationId: v.pipe(
                v.string(),
                v.description('The unique identifier of the app the configuration was created for'),
                v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
              ),
              oauthConfiguration: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              ),
              ownerId: v.pipe(
                v.string(),
                v.description('The user or team ID that owns the configuration'),
                v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
              ),
              projects: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                  ),
                  v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
                ),
              ),
              removedLogDrainsAt: v.optional(v.number()),
              removedProjectEnvsAt: v.optional(v.number()),
              removedTokensAt: v.optional(v.number()),
              removedWebhooksAt: v.optional(v.number()),
              scopes: v.pipe(
                v.array(v.string()),
                v.description(
                  'The resources that are allowed to be accessed by the configuration.',
                ),
                v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
              ),
              scopesQueue: v.optional(
                v.array(
                  v.object({
                    confirmedAt: v.optional(v.number()),
                    note: v.string(),
                    requestedAt: v.number(),
                    scopes: v.object({
                      added: v.array(
                        v.picklist([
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
                        ]),
                      ),
                      upgraded: v.array(
                        v.picklist([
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
                        ]),
                      ),
                    }),
                  }),
                ),
              ),
              slug: v.pipe(
                v.string(),
                v.description('The slug of the integration the configuration is created for.'),
                v.metadata({ examples: ['slack'] }),
              ),
              source: v.optional(
                v.pipe(
                  v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
                  v.description(
                    'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                  ),
                  v.metadata({ examples: ['marketplace'] }),
                ),
              ),
              teamId: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'When the configuration was created for a team, this will show the ID of the team.',
                  ),
                  v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
                ),
              ),
              type: v.literal('integration-configuration'),
              updatedAt: v.pipe(
                v.number(),
                v.description('A timestamp that tells you when the configuration was updated.'),
                v.metadata({ examples: [1558531915505] }),
              ),
              userId: v.pipe(
                v.string(),
                v.description('The ID of the user that created the configuration.'),
                v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
              ),
            }),
            v.description('Make all properties in T optional'),
          ),
        ),
        v.array(
          v.object({
            completedAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'A timestamp that tells you when the configuration was installed successfully',
                ),
                v.metadata({ examples: [1558531915505] }),
              ),
            ),
            createdAt: v.pipe(
              v.number(),
              v.description('A timestamp that tells you when the configuration was created'),
              v.metadata({ examples: [1558531915505] }),
            ),
            deletedAt: v.optional(
              v.pipe(
                v.nullable(v.number()),
                v.description('A timestamp that tells you when the configuration was updated.'),
                v.metadata({ examples: [1558531915505] }),
              ),
            ),
            disabledAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                ),
                v.metadata({ examples: [1558531915505] }),
              ),
            ),
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the configuration'),
              v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
            ),
            integration: v.object({
              assignedBetaLabelAt: v.optional(v.number()),
              category: v.string(),
              flags: v.optional(v.array(v.string())),
              icon: v.string(),
              isLegacy: v.boolean(),
              name: v.string(),
            }),
            integrationId: v.pipe(
              v.string(),
              v.description('The unique identifier of the app the configuration was created for'),
              v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
            ),
            oauthConfiguration: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
            ownerId: v.pipe(
              v.string(),
              v.description('The user or team ID that owns the configuration'),
              v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
            ),
            projects: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                ),
                v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
              ),
            ),
            removedLogDrainsAt: v.optional(v.number()),
            removedProjectEnvsAt: v.optional(v.number()),
            removedTokensAt: v.optional(v.number()),
            removedWebhooksAt: v.optional(v.number()),
            scopes: v.pipe(
              v.array(v.string()),
              v.description('The resources that are allowed to be accessed by the configuration.'),
              v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
            ),
            scopesQueue: v.optional(
              v.array(
                v.object({
                  confirmedAt: v.optional(v.number()),
                  note: v.string(),
                  requestedAt: v.number(),
                  scopes: v.object({
                    added: v.array(
                      v.picklist([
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
                      ]),
                    ),
                    upgraded: v.array(
                      v.picklist([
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
                      ]),
                    ),
                  }),
                }),
              ),
            ),
            slug: v.pipe(
              v.string(),
              v.description('The slug of the integration the configuration is created for.'),
              v.metadata({ examples: ['slack'] }),
            ),
            source: v.optional(
              v.pipe(
                v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
                v.description(
                  'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                ),
                v.metadata({ examples: ['marketplace'] }),
              ),
            ),
            teamId: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'When the configuration was created for a team, this will show the ID of the team.',
                ),
                v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
              ),
            ),
            type: v.literal('integration-configuration'),
            updatedAt: v.pipe(
              v.number(),
              v.description('A timestamp that tells you when the configuration was updated.'),
              v.metadata({ examples: [1558531915505] }),
            ),
            userId: v.pipe(
              v.string(),
              v.description('The ID of the user that created the configuration.'),
              v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
            ),
          }),
        ),
      ]),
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
      v.object({
        provider: v.optional(v.picklist(['github', 'gitlab', 'bitbucket'])),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.union([v.string(), v.number()]),
          name: v.optional(v.string()),
          ownerType: v.string(),
          provider: v.string(),
          slug: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.description('ID of the log drain to be deleted')),
        teamId: v.optional(v.string()),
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
      v.object({
        query: v.optional(v.string()),
        namespaceId: v.optional(
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.string(),
            ]),
          ),
        ),
        provider: v.optional(v.picklist(['github', 'gitlab', 'bitbucket'])),
        installationId: v.optional(v.string()),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        gitAccount: v.object({
          namespaceId: v.nullable(v.union([v.string(), v.number()])),
          provider: v.picklist(['github', 'gitlab', 'bitbucket']),
        }),
        repos: v.array(
          v.object({
            defaultBranch: v.string(),
            id: v.union([v.string(), v.number()]),
            name: v.string(),
            namespace: v.string(),
            ownerType: v.picklist(['team', 'user']),
            private: v.boolean(),
            slug: v.string(),
            updatedAt: v.number(),
            url: v.string(),
          }),
        ),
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
    .input(
      v.object({
        projectId: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          branch: v.optional(
            v.pipe(
              v.string(),
              v.description('The branch to filter logs by'),
              v.metadata({ examples: ['main'] }),
            ),
          ),
          configurationId: v.optional(
            v.pipe(v.string(), v.description('The ID of the related integration configuration')),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description(
              'A number containing the date when the log-drain was created in in milliseconds',
            ),
            v.metadata({ examples: [1567024758130] }),
          ),
          deliveryFormat: v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The log-drain defined delivery format'),
            v.metadata({ examples: [['lambda', 'build']] }),
          ),
          environment: v.optional(
            v.pipe(
              v.picklist(['preview', 'production']),
              v.description('The environment to filter logs by'),
              v.metadata({ examples: ['production'] }),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Construct a type with a set of properties K of type T'),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The log-drain id'),
            v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
          ),
          ownerId: v.pipe(
            v.string(),
            v.description('The unique ID of the team the deployment belongs to'),
            v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
          ),
          projectIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The ID of the projects the deployment is associated with'),
              v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
            ),
          ),
          sources: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                  v.description('The log-drain defined sources'),
                  v.metadata({ examples: [['lambda', 'build']] }),
                ),
              ),
              v.description('The log-drain defined sources'),
              v.metadata({ examples: [['lambda', 'build']] }),
            ),
          ),
          type: v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The log-drain defined delivery format'),
            v.metadata({ examples: [['lambda', 'build']] }),
          ),
          url: v.pipe(
            v.string(),
            v.description('A string with the URL of the log-drain'),
            v.metadata({ examples: ['https://my-log-drain.com'] }),
          ),
        }),
      ),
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
      v.object({
        teamId: v.optional(v.string()),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        deliveryFormat: v.pipe(
          v.picklist(['json', 'ndjson']),
          v.description('The delivery log format'),
          v.metadata({ examples: ['json'] }),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Headers to be sent together with the request'),
          ),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        sources: v.pipe(
          v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.regex(/^(http|https)?:\/\//)),
          v.description('The log drain url'),
        ),
      }),
    )
    .output(
      v.object({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch to filter logs by'),
            v.metadata({ examples: ['main'] }),
          ),
        ),
        configurationId: v.optional(
          v.pipe(v.string(), v.description('The ID of the related integration configuration')),
        ),
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the log-drain was created in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        deliveryFormat: v.pipe(
          v.picklist(['json', 'ndjson', 'syslog']),
          v.description('The log-drain defined delivery format'),
          v.metadata({ examples: [['lambda', 'build']] }),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment to filter logs by'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The key/value pairs that will be sent as headers to the log-drain'),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The log-drain id'),
          v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the team the deployment belongs to'),
          v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The ID of the projects the deployment is associated with'),
            v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
          ),
        ),
        secret: v.optional(
          v.pipe(v.string(), v.description('The secret to validate the log-drain payload')),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                v.description('The log-drain defined sources'),
                v.metadata({ examples: [['lambda', 'build']] }),
              ),
            ),
            v.description('The log-drain defined sources'),
            v.metadata({ examples: [['lambda', 'build']] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['json', 'ndjson', 'syslog']),
          v.description('The log-drain defined delivery format'),
          v.metadata({ examples: [['lambda', 'build']] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('A string with the URL of the log-drain'),
          v.metadata({ examples: ['https://my-log-drain.com'] }),
        ),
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
    .input(v.object({ id: v.string(), teamId: v.optional(v.string()) }))
    .output(
      v.object({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch to filter logs by'),
            v.metadata({ examples: ['main'] }),
          ),
        ),
        configurationId: v.optional(
          v.pipe(v.string(), v.description('The ID of the related integration configuration')),
        ),
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the log-drain was created in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        deliveryFormat: v.pipe(
          v.picklist(['json', 'ndjson', 'syslog']),
          v.description('The log-drain defined delivery format'),
          v.metadata({ examples: [['lambda', 'build']] }),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment to filter logs by'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The log-drain id'),
          v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the team the deployment belongs to'),
          v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The ID of the projects the deployment is associated with'),
            v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                v.description('The log-drain defined sources'),
                v.metadata({ examples: [['lambda', 'build']] }),
              ),
            ),
            v.description('The log-drain defined sources'),
            v.metadata({ examples: [['lambda', 'build']] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['json', 'ndjson', 'syslog']),
          v.description('The log-drain defined delivery format'),
          v.metadata({ examples: [['lambda', 'build']] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('A string with the URL of the log-drain'),
          v.metadata({ examples: ['https://my-log-drain.com'] }),
        ),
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
    .input(v.object({ id: v.string(), teamId: v.optional(v.string()) })),
  getV1ProjectsIdOrNameEnvId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{idOrName}/env/{id}',
      tags: ['projects'],
      summary: 'Retrieve the decrypted value of an environment variable of a project by id',
      description: 'Retrieve the environment variable for a given project.',
    })
    .input(
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique ID for the environment variable to get the decrypted value.'),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        configurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        createdBy: v.optional(v.nullable(v.string())),
        decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
        edgeConfigId: v.optional(v.nullable(v.string())),
        edgeConfigTokenId: v.optional(v.nullable(v.string())),
        gitBranch: v.optional(v.string()),
        id: v.optional(v.string()),
        key: v.string(),
        target: v.optional(
          v.union([
            v.array(v.picklist(['production', 'preview', 'development', 'preview', 'development'])),
            v.picklist(['production', 'preview', 'development', 'preview', 'development']),
          ]),
        ),
        type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
        updatedAt: v.optional(v.number()),
        updatedBy: v.optional(v.nullable(v.string())),
        value: v.string(),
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
      v.strictObject({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
            ),
            v.metadata({ examples: ['A Random Team'] }),
          ),
        ),
        slug: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(48)),
          v.description('The desired slug for the Team'),
          v.metadata({ examples: ['a-random-team'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Id of the created team'),
            v.metadata({ examples: ['team_nLlpyC6RE1qxqglFKbrMxlud'] }),
          ),
        }),
        v.description('The team was created successfuly'),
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
      v.object({
        teamId: v.string(),
        reasons: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.pipe(
                    v.string(),
                    v.description('Description of the reason why the team is being deleted.'),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('Idenitifier slug of the reason why the team is being deleted.'),
                  ),
                }),
                v.description('An object describing the reason why the team is being deleted.'),
              ),
            ),
            v.description(
              'Optional array of objects that describe the reason why the team is being deleted.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the deleted Team'),
            v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
          ),
        }),
        v.description('The Team was successfuly deleted'),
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
      v.object({
        inviteId: v.pipe(
          v.string(),
          v.description('The Team invite code ID.'),
          v.metadata({ examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'] }),
        ),
        teamId: v.string(),
      }),
    )
    .output(v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) })),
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
      v.object({
        teamId: v.string(),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address of the user to invite'),
            v.metadata({ examples: ['john@example.com'] }),
          ),
        ),
        role: v.optional(v.any()),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the user to invite'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('The email of the invited user'),
            v.metadata({ examples: ['john@user.co'] }),
          ),
          role: v.pipe(
            v.string(),
            v.description('The role used for the invitation'),
            v.metadata({ examples: ['MEMBER'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.description('The ID of the invited user'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('The username of the invited user'),
            v.metadata({ examples: ['john-doe'] }),
          ),
        }),
        v.description('The member was successfully added to the team'),
      ),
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
      v.object({
        teamId: v.string(),
        inviteCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The invite code to join the team.'),
            v.metadata({ examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          from: v.pipe(
            v.string(),
            v.description('The origin of how the user joined.'),
            v.metadata({ examples: ['email'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the team the user joined.'),
            v.metadata({ examples: ['My Team'] }),
          ),
          slug: v.pipe(
            v.string(),
            v.description('The slug of the team the user joined.'),
            v.metadata({ examples: ['my-team'] }),
          ),
          teamId: v.pipe(
            v.string(),
            v.description('The ID of the team the user joined.'),
            v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
          ),
        }),
        v.description('Successfully joined a team.'),
      ),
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
      v.object({
        uid: v.pipe(
          v.string(),
          v.description('The user ID of the member.'),
          v.metadata({ examples: ['ndlgr43fadlPyCtREAqxxdyFK'] }),
        ),
        teamId: v.string(),
      }),
    )
    .output(v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) })),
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
      v.object({
        uid: v.pipe(
          v.string(),
          v.description('The ID of the member.'),
          v.metadata({ examples: ['ndfasllgPyCtREAqxxdyFKb'] }),
        ),
        teamId: v.string(),
        confirmed: v.optional(
          v.pipe(
            v.literal(true),
            v.description('Accept a user who requested access to the team.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        joinedFrom: v.optional(v.partial(v.strictObject({ ssoUserId: v.null() }))),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description('The role in the team of the member.'),
            v.metadata({ examples: [['MEMBER', 'VIEWER']] }),
          ),
        ),
      }),
    )
    .output(v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) })),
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
      v.object({
        teamId: v.string(),
        joinedFrom: v.strictObject({
          commitId: v.optional(
            v.pipe(
              v.string(),
              v.description('The commit sha if the origin is a git provider.'),
              v.metadata({ examples: ['f498d25d8bd654b578716203be73084b31130cd7'] }),
            ),
          ),
          gitUserId: v.optional(
            v.pipe(
              v.union([v.string(), v.number()]),
              v.description('The ID of the Git account of the user who requests access.'),
              v.metadata({ examples: [103053343] }),
            ),
          ),
          gitUserLogin: v.optional(
            v.pipe(
              v.string(),
              v.description('The login name for the Git account of the user who requests access.'),
              v.metadata({ examples: ['jane-doe'] }),
            ),
          ),
          origin: v.pipe(
            v.picklist(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback']),
            v.description('The origin of the request.'),
            v.metadata({ examples: ['github'] }),
          ),
          repoId: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the repository for the given Git provider.'),
              v.metadata({ examples: ['67753070'] }),
            ),
          ),
          repoPath: v.optional(
            v.pipe(
              v.string(),
              v.description('The path to the repository for the given Git provider.'),
              v.metadata({ examples: ['jane-doe/example'] }),
            ),
          ),
        }),
      }),
    )
    .output(
      v.object({
        accessRequestedAt: v.optional(v.number()),
        bitbucket: v.nullable(v.partial(v.object({ login: v.string() }))),
        confirmed: v.optional(v.boolean()),
        github: v.nullable(v.partial(v.object({ login: v.string() }))),
        gitlab: v.nullable(v.partial(v.object({ login: v.string() }))),
        joinedFrom: v.optional(
          v.object({
            commitId: v.optional(v.string()),
            dsyncConnectedAt: v.optional(v.number()),
            dsyncUserId: v.optional(v.string()),
            gitUserId: v.optional(v.union([v.string(), v.number()])),
            gitUserLogin: v.optional(v.string()),
            idpUserId: v.optional(v.string()),
            origin: v.picklist([
              'import',
              'teams',
              'github',
              'gitlab',
              'bitbucket',
              'feedback',
              'mail',
              'link',
              'saml',
              'dsync',
            ]),
            repoId: v.optional(v.string()),
            repoPath: v.optional(v.string()),
            ssoConnectedAt: v.optional(v.number()),
            ssoUserId: v.optional(v.string()),
          }),
        ),
        teamName: v.string(),
        teamSlug: v.string(),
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
    .input(v.object({ userId: v.string(), teamId: v.string() }))
    .output(
      v.object({
        accessRequestedAt: v.pipe(
          v.number(),
          v.description('Timestamp in milliseconds when the user requested access to the team.'),
          v.metadata({ examples: [1588720733602] }),
        ),
        bitbucket: v.pipe(
          v.nullable(v.partial(v.object({ login: v.string() }))),
          v.description('Map of the connected Bitbucket account.'),
        ),
        confirmed: v.pipe(
          v.boolean(),
          v.description(
            "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
          ),
          v.metadata({ examples: [false] }),
        ),
        github: v.pipe(
          v.nullable(v.partial(v.object({ login: v.string() }))),
          v.description('Map of the connected GitHub account.'),
        ),
        gitlab: v.pipe(
          v.nullable(v.partial(v.object({ login: v.string() }))),
          v.description('Map of the connected GitLab account.'),
        ),
        joinedFrom: v.pipe(
          v.object({
            commitId: v.optional(v.string()),
            dsyncConnectedAt: v.optional(v.number()),
            dsyncUserId: v.optional(v.string()),
            gitUserId: v.optional(v.union([v.string(), v.number()])),
            gitUserLogin: v.optional(v.string()),
            idpUserId: v.optional(v.string()),
            origin: v.picklist([
              'import',
              'mail',
              'link',
              'teams',
              'github',
              'gitlab',
              'bitbucket',
              'saml',
              'dsync',
              'feedback',
            ]),
            repoId: v.optional(v.string()),
            repoPath: v.optional(v.string()),
            ssoConnectedAt: v.optional(v.number()),
            ssoUserId: v.optional(v.string()),
          }),
          v.description('A map that describes the origin from where the user joined.'),
        ),
        teamName: v.pipe(
          v.string(),
          v.description('The name of the team.'),
          v.metadata({ examples: ['My Team'] }),
        ),
        teamSlug: v.pipe(
          v.string(),
          v.description('The slug of the team.'),
          v.metadata({ examples: ['my-team'] }),
        ),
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
      v.partial(
        v.strictObject({
          reasons: v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.pipe(
                    v.string(),
                    v.description(
                      'Description of the reason why the User account is being deleted.',
                    ),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description(
                      'Idenitifier slug of the reason why the User account is being deleted.',
                    ),
                  ),
                }),
                v.description(
                  'An object describing the reason why the User account is being deleted.',
                ),
              ),
            ),
            v.description(
              'Optional array of objects that describe the reason why the User account is being deleted.',
            ),
          ),
        }),
      ),
    )
    .output(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('Email address of the User who has initiated deletion.'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique identifier of the User who has initiated deletion.'),
        ),
        message: v.pipe(
          v.string(),
          v.description('User deletion progress status.'),
          v.metadata({ examples: ['Verification email sent'] }),
        ),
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
    .input(
      v.object({
        projectId: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.array(
          v.object({
            createdAt: v.pipe(
              v.number(),
              v.description(
                'A number containing the date when the webhook was created in in milliseconds',
              ),
              v.metadata({ examples: [1567024758130] }),
            ),
            events: v.pipe(
              v.array(
                v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The webhooks events'),
                  v.metadata({ examples: ['deployment.created'] }),
                ),
              ),
              v.description('The webhooks events'),
              v.metadata({ examples: ['deployment.created'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The webhook id'),
              v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
            ),
            ownerId: v.pipe(
              v.string(),
              v.description('The unique ID of the team the webhook belongs to'),
              v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
            ),
            projectIds: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('The ID of the projects the webhook is associated with'),
                v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
              ),
            ),
            projectsMetadata: v.nullable(
              v.array(
                v.object({
                  framework: v.optional(
                    v.nullable(
                      v.picklist([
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
                      ]),
                    ),
                  ),
                  id: v.string(),
                  latestDeployment: v.optional(v.string()),
                  name: v.string(),
                }),
              ),
            ),
            updatedAt: v.pipe(
              v.number(),
              v.description(
                'A number containing the date when the webhook was updated in in milliseconds',
              ),
              v.metadata({ examples: [1567024758130] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('A string with the URL of the webhook'),
              v.metadata({ examples: ['https://my-webhook.com'] }),
            ),
          }),
        ),
        v.array(
          v.object({
            createdAt: v.pipe(
              v.number(),
              v.description(
                'A number containing the date when the webhook was created in in milliseconds',
              ),
              v.metadata({ examples: [1567024758130] }),
            ),
            events: v.pipe(
              v.array(
                v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The webhooks events'),
                  v.metadata({ examples: ['deployment.created'] }),
                ),
              ),
              v.description('The webhooks events'),
              v.metadata({ examples: ['deployment.created'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The webhook id'),
              v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
            ),
            ownerId: v.pipe(
              v.string(),
              v.description('The unique ID of the team the webhook belongs to'),
              v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
            ),
            projectIds: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('The ID of the projects the webhook is associated with'),
                v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
              ),
            ),
            updatedAt: v.pipe(
              v.number(),
              v.description(
                'A number containing the date when the webhook was updated in in milliseconds',
              ),
              v.metadata({ examples: [1567024758130] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('A string with the URL of the webhook'),
              v.metadata({ examples: ['https://my-webhook.com'] }),
            ),
          }),
        ),
      ]),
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
      v.object({
        teamId: v.optional(v.string()),
        events: v.pipe(
          v.array(
            v.picklist([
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
            ]),
          ),
          v.minLength(1),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        url: v.pipe(v.string(), v.url(), v.regex(/^https?:\/\//)),
      }),
    )
    .output(
      v.object({
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        events: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('The webhooks events'),
              v.metadata({ examples: ['deployment.created'] }),
            ),
          ),
          v.description('The webhooks events'),
          v.metadata({ examples: ['deployment.created'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The webhook id'),
          v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the team the webhook belongs to'),
          v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The ID of the projects the webhook is associated with'),
            v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
          ),
        ),
        secret: v.pipe(v.string(), v.description('The webhook secret used to sign the payload')),
        updatedAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('A string with the URL of the webhook'),
          v.metadata({ examples: ['https://my-webhook.com'] }),
        ),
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
    .input(v.object({ id: v.string(), teamId: v.optional(v.string()) }))
    .output(
      v.object({
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        events: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('The webhooks events'),
              v.metadata({ examples: ['deployment.created'] }),
            ),
          ),
          v.description('The webhooks events'),
          v.metadata({ examples: ['deployment.created'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The webhook id'),
          v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the team the webhook belongs to'),
          v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The ID of the projects the webhook is associated with'),
            v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
          ),
        ),
        updatedAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('A string with the URL of the webhook'),
          v.metadata({ examples: ['https://my-webhook.com'] }),
        ),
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
    .input(v.object({ id: v.string(), teamId: v.optional(v.string()) })),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.array(
          v.object({
            configurationId: v.optional(v.nullable(v.string())),
            createdAt: v.optional(v.number()),
            createdBy: v.optional(v.nullable(v.string())),
            decrypted: v.optional(
              v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            ),
            edgeConfigId: v.optional(v.nullable(v.string())),
            edgeConfigTokenId: v.optional(v.nullable(v.string())),
            gitBranch: v.optional(v.string()),
            id: v.optional(v.string()),
            key: v.string(),
            target: v.optional(
              v.union([
                v.array(
                  v.picklist([
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ]),
                ),
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ]),
            ),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.optional(v.number()),
            updatedBy: v.optional(v.nullable(v.string())),
            value: v.string(),
          }),
        ),
        v.partial(
          v.object({
            configurationId: v.nullable(v.string()),
            createdAt: v.number(),
            createdBy: v.nullable(v.string()),
            decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            edgeConfigId: v.nullable(v.string()),
            edgeConfigTokenId: v.nullable(v.string()),
            gitBranch: v.string(),
            id: v.string(),
            key: v.string(),
            system: v.boolean(),
            target: v.union([
              v.array(
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ]),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.number(),
            updatedBy: v.nullable(v.string()),
            value: v.string(),
          }),
        ),
      ]),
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
      v.object({
        deploymentId: v.pipe(v.string(), v.description('The deployment unique identifier')),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        builds: v.array(
          v.pipe(
            v.object({
              config: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      distDir: v.string(),
                      forceBuildIn: v.string(),
                      reuseWorkPathFrom: v.string(),
                      zeroConfig: v.boolean(),
                    }),
                  ),
                  v.description("An object that contains the Build's configuration"),
                  v.metadata({ examples: [{ zeroConfig: true }] }),
                ),
              ),
              copiedFrom: v.optional(v.string()),
              createdAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The time at which the Build was created'),
                  v.metadata({ examples: [1567071524208] }),
                ),
              ),
              createdIn: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The region where the Build was first created'),
                  v.metadata({ examples: ['sfo1'] }),
                ),
              ),
              deployedAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The time at which the Build was deployed'),
                  v.metadata({ examples: [1567071598563] }),
                ),
              ),
              deploymentId: v.pipe(
                v.string(),
                v.description('The unique identifier of the deployment'),
                v.metadata({ examples: ['dpl_BRGyoU2Jzzwx7myBnqv3xjRDD2GnHTwUWyFybnrUvjDD'] }),
              ),
              entrypoint: v.pipe(
                v.string(),
                v.description('The entrypoint of the deployment'),
                v.metadata({ examples: ['api/index.js'] }),
              ),
              fingerprint: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('The unique identifier of the Build'),
                v.metadata({ examples: ['bld_q5fj68jh7eewfe8'] }),
              ),
              output: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      digest: v.pipe(v.string(), v.description('The SHA1 of the file')),
                      edge: v.optional(
                        v.pipe(
                          v.nullable(
                            v.object({
                              regions: v.pipe(
                                v.nullable(v.array(v.string())),
                                v.description(
                                  'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                                ),
                              ),
                            }),
                          ),
                          v.description('Exists if the output is an edge function.'),
                        ),
                      ),
                      lambda: v.optional(
                        v.pipe(
                          v.nullable(
                            v.object({
                              deployedTo: v.array(v.string()),
                              functionName: v.string(),
                              layers: v.optional(v.array(v.string())),
                              memorySize: v.optional(v.number()),
                              timeout: v.optional(v.number()),
                            }),
                          ),
                          v.description(
                            'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                          ),
                        ),
                      ),
                      mode: v.pipe(v.number(), v.description('The POSIX file permissions')),
                      path: v.pipe(
                        v.string(),
                        v.description('The absolute path of the file or Serverless Function'),
                      ),
                      size: v.optional(
                        v.pipe(v.number(), v.description('The size of the file in bytes')),
                      ),
                      type: v.optional(
                        v.pipe(
                          v.picklist(['lambda', 'file', 'edge']),
                          v.description('The type of the output'),
                        ),
                      ),
                    }),
                    v.description(
                      'A list of outputs for the Build that can be either Serverless Functions or static files',
                    ),
                  ),
                ),
                v.description(
                  'A list of outputs for the Build that can be either Serverless Functions or static files',
                ),
              ),
              readyState: v.pipe(
                v.picklist([
                  'BUILDING',
                  'ERROR',
                  'INITIALIZING',
                  'QUEUED',
                  'READY',
                  'CANCELED',
                  'UPLOADING',
                  'DEPLOYING',
                  'ARCHIVED',
                ]),
                v.description(
                  'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                ),
                v.metadata({ examples: ['READY'] }),
              ),
              readyStateAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The time at which the Build state was last modified'),
                  v.metadata({ examples: [1567024758130] }),
                ),
              ),
              scheduledAt: v.optional(
                v.pipe(
                  v.nullable(v.number()),
                  v.description('The time at which the Build was scheduled to be built'),
                  v.metadata({ examples: [1567024756543] }),
                ),
              ),
              use: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The Runtime the Build used to generate the output'),
                  v.metadata({ examples: ['@vercel/node'] }),
                ),
              ),
            }),
            v.description('An object representing a Build on Vercel'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the deployment.'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        alias: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
          ),
          v.metadata({ examples: [[]] }),
        ),
        aliasAssigned: v.pipe(
          v.boolean(),
          v.description(
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
          ),
          v.metadata({ examples: [true] }),
        ),
        aliasAssignedAt: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
        aliasError: v.optional(
          v.pipe(
            v.nullable(v.object({ code: v.string(), message: v.string() })),
            v.description(
              'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        aliasFinal: v.optional(v.nullable(v.string())),
        aliasWarning: v.optional(
          v.nullable(
            v.object({
              action: v.optional(v.string()),
              code: v.string(),
              link: v.optional(v.string()),
              message: v.string(),
            }),
          ),
        ),
        automaticAliases: v.optional(v.array(v.string())),
        bootedAt: v.number(),
        build: v.object({
          env: v.pipe(
            v.array(v.string()),
            v.description(
              'The keys of the environment variables that were assigned during the build phase.',
            ),
            v.metadata({ examples: [['MY_ENV_VAR']] }),
          ),
        }),
        buildErrorAt: v.optional(v.number()),
        buildingAt: v.number(),
        builds: v.optional(
          v.array(
            v.object({
              config: v.optional(
                v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description("An object containing the deployment's metadata"),
                      v.metadata({ examples: [{ foo: 'bar' }] }),
                    ),
                  ),
                  v.description("An object containing the deployment's metadata"),
                  v.metadata({ examples: [{ foo: 'bar' }] }),
                ),
              ),
              src: v.optional(v.string()),
              use: v.string(),
            }),
          ),
        ),
        canceledAt: v.optional(v.number()),
        checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
        checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the deployment was created in milliseconds',
          ),
          v.metadata({ examples: [1540257589405] }),
        ),
        createdIn: v.pipe(
          v.string(),
          v.description('The region where the deployment was first created'),
          v.metadata({ examples: ['sfo1'] }),
        ),
        creator: v.pipe(
          v.object({
            uid: v.pipe(
              v.string(),
              v.description('The ID of the user that created the deployment'),
              v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description('The username of the user that created the deployment'),
                v.metadata({ examples: ['john-doe'] }),
              ),
            ),
          }),
          v.description('Information about the deployment creator'),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description('The keys of the environment variables that were assigned during runtime'),
          v.metadata({ examples: [['MY_SECRET']] }),
        ),
        errorCode: v.optional(v.string()),
        errorLink: v.optional(v.string()),
        errorMessage: v.optional(v.nullable(v.string())),
        errorStep: v.optional(v.string()),
        functions: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.partial(
                    v.object({
                      excludeFiles: v.string(),
                      includeFiles: v.string(),
                      maxDuration: v.number(),
                      memory: v.number(),
                      runtime: v.string(),
                    }),
                  ),
                  v.description('An object used to configure your Serverless Functions'),
                  v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
                ),
              ),
            ),
            v.description('An object used to configure your Serverless Functions'),
            v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
          ),
        ),
        gitRepo: v.optional(
          v.nullable(
            v.union([
              v.object({
                defaultBranch: v.string(),
                name: v.string(),
                namespace: v.string(),
                ownerType: v.picklist(['user', 'team']),
                path: v.string(),
                private: v.boolean(),
                projectId: v.number(),
                type: v.literal('gitlab'),
                url: v.string(),
              }),
              v.object({
                defaultBranch: v.string(),
                name: v.string(),
                org: v.string(),
                ownerType: v.picklist(['user', 'team']),
                path: v.string(),
                private: v.boolean(),
                repo: v.string(),
                repoId: v.number(),
                repoOwnerId: v.string(),
                type: v.literal('github'),
              }),
              v.object({
                defaultBranch: v.string(),
                name: v.string(),
                owner: v.string(),
                ownerType: v.picklist(['user', 'team']),
                path: v.string(),
                private: v.boolean(),
                repoUuid: v.string(),
                slug: v.string(),
                type: v.literal('bitbucket'),
                workspaceUuid: v.string(),
              }),
            ]),
          ),
        ),
        gitSource: v.optional(
          v.union([
            v.object({
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repoId: v.union([v.string(), v.number()]),
              sha: v.optional(v.string()),
              type: v.literal('github'),
            }),
            v.object({
              org: v.string(),
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repo: v.string(),
              sha: v.optional(v.string()),
              type: v.literal('github'),
            }),
            v.object({
              prId: v.optional(v.nullable(v.number())),
              projectId: v.union([v.string(), v.number()]),
              ref: v.optional(v.nullable(v.string())),
              sha: v.optional(v.string()),
              type: v.literal('gitlab'),
            }),
            v.object({
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repoUuid: v.string(),
              sha: v.optional(v.string()),
              type: v.literal('bitbucket'),
              workspaceUuid: v.optional(v.string()),
            }),
            v.object({
              owner: v.string(),
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              sha: v.optional(v.string()),
              slug: v.string(),
              type: v.literal('bitbucket'),
            }),
            v.object({
              gitUrl: v.string(),
              ref: v.string(),
              sha: v.string(),
              type: v.literal('custom'),
            }),
            v.object({
              org: v.optional(v.string()),
              ref: v.string(),
              repo: v.optional(v.string()),
              repoId: v.number(),
              sha: v.string(),
              type: v.literal('github'),
            }),
            v.object({
              projectId: v.number(),
              ref: v.string(),
              sha: v.string(),
              type: v.literal('gitlab'),
            }),
            v.object({
              owner: v.optional(v.string()),
              ref: v.string(),
              repoUuid: v.string(),
              sha: v.string(),
              slug: v.optional(v.string()),
              type: v.literal('bitbucket'),
              workspaceUuid: v.string(),
            }),
          ]),
        ),
        id: v.pipe(
          v.string(),
          v.description('A string holding the unique ID of the deployment'),
          v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
        ),
        inspectorUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Vercel URL to inspect the deployment.'),
          v.metadata({ examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'] }),
        ),
        isInConcurrentBuildsQueue: v.pipe(
          v.boolean(),
          v.description(
            'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
          ),
          v.metadata({ examples: [false] }),
        ),
        lambdas: v.optional(
          v.array(
            v.object({
              createdAt: v.optional(v.number()),
              entrypoint: v.optional(v.nullable(v.string())),
              id: v.string(),
              output: v.array(v.object({ functionName: v.string(), path: v.string() })),
              readyState: v.optional(v.picklist(['INITIALIZING', 'BUILDING', 'READY', 'ERROR'])),
              readyStateAt: v.optional(v.number()),
            }),
          ),
        ),
        meta: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          v.description("An object containing the deployment's metadata"),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
        monorepoManager: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An monorepo manager that was used for the deployment'),
            v.metadata({ examples: ['turbo'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the project associated with the deployment at the time that the deployment was created',
          ),
          v.metadata({ examples: ['my-project'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the user or team the deployment belongs to'),
          v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        plan: v.pipe(
          v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
          v.description('The pricing plan the deployment was made under'),
          v.metadata({ examples: ['pro'] }),
        ),
        previewCommentsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not preview comments are enabled for the deployment'),
            v.metadata({ examples: [false] }),
          ),
        ),
        projectId: v.pipe(
          v.string(),
          v.description('The ID of the project the deployment is associated with'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        public: v.pipe(
          v.boolean(),
          v.description(
            'A boolean representing if the deployment is public or not. By default this is `false`',
          ),
          v.metadata({ examples: [false] }),
        ),
        readyState: v.pipe(
          v.picklist(['INITIALIZING', 'BUILDING', 'READY', 'ERROR', 'QUEUED', 'CANCELED']),
          v.description(
            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
          ),
          v.metadata({ examples: ['READY'] }),
        ),
        regions: v.pipe(
          v.array(v.string()),
          v.description('The regions the deployment exists in'),
          v.metadata({ examples: [['sfo1']] }),
        ),
        routes: v.pipe(
          v.nullable(
            v.array(
              v.union([
                v.pipe(
                  v.object({
                    caseSensitive: v.optional(v.boolean()),
                    check: v.optional(v.boolean()),
                    continue: v.optional(v.boolean()),
                    dest: v.optional(v.string()),
                    has: v.optional(
                      v.array(
                        v.union([
                          v.object({ type: v.literal('host'), value: v.string() }),
                          v.object({
                            key: v.string(),
                            type: v.picklist(['header', 'cookie', 'query']),
                            value: v.optional(v.string()),
                          }),
                        ]),
                      ),
                    ),
                    headers: v.optional(v.record(v.string(), v.string())),
                    important: v.optional(v.boolean()),
                    locale: v.optional(
                      v.partial(
                        v.object({
                          cookie: v.string(),
                          redirect: v.pipe(
                            v.record(v.string(), v.string()),
                            v.description('Construct a type with a set of properties K of type T'),
                          ),
                        }),
                      ),
                    ),
                    methods: v.optional(v.array(v.string())),
                    middleware: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'A middleware index in the `middleware` key under the build result',
                        ),
                      ),
                    ),
                    middlewarePath: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                        ),
                      ),
                    ),
                    middlewareRawSrc: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description('The original middleware matchers.'),
                      ),
                    ),
                    missing: v.optional(
                      v.array(
                        v.union([
                          v.object({ type: v.literal('host'), value: v.string() }),
                          v.object({
                            key: v.string(),
                            type: v.picklist(['header', 'cookie', 'query']),
                            value: v.optional(v.string()),
                          }),
                        ]),
                      ),
                    ),
                    override: v.optional(v.boolean()),
                    src: v.string(),
                    status: v.optional(v.number()),
                  }),
                  v.description(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                  v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
                ),
                v.pipe(
                  v.object({
                    dest: v.optional(v.string()),
                    handle: v.picklist([
                      'filesystem',
                      'hit',
                      'miss',
                      'rewrite',
                      'error',
                      'resource',
                    ]),
                    src: v.optional(v.string()),
                    status: v.optional(v.number()),
                  }),
                  v.description(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                  v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
                ),
                v.pipe(
                  v.object({ continue: v.boolean(), middleware: v.literal(0), src: v.string() }),
                  v.description(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                  v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
                ),
              ]),
            ),
          ),
          v.description(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
          v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
            v.description('Where was the deployment created from'),
            v.metadata({ examples: ['cli'] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.nullable(v.picklist(['staging', 'production'])),
            v.description(
              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        team: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the team owner'),
                v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the team owner'),
                v.metadata({ examples: ['FSociety'] }),
              ),
              slug: v.pipe(
                v.string(),
                v.description('The slug of the team owner'),
                v.metadata({ examples: ['fsociety'] }),
              ),
            }),
            v.description('The team that owns the deployment if any'),
          ),
        ),
        type: v.literal('LAMBDAS'),
        url: v.pipe(
          v.string(),
          v.description('A string with the unique URL of the deployment'),
          v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
        ),
        userAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of domains that were provided by the user when creating the Deployment.',
            ),
            v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
          ),
        ),
        version: v.pipe(
          v.literal(2),
          v.description('The platform version that was used to create the deployment.'),
          v.metadata({ examples: [2] }),
        ),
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
      v.object({
        forceNew: v.optional(
          v.pipe(
            v.picklist(['0', '1']),
            v.description('Forces a new deployment even if there is a previous similar deployment'),
          ),
        ),
        skipAutoDetectionConfirmation: v.optional(
          v.pipe(
            v.picklist(['0', '1']),
            v.description(
              'Allows to skip framework detection so the API would not fail to ask for confirmation',
            ),
          ),
        ),
        teamId: v.optional(v.string()),
        $schema: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Ignored. Can be set to get completions, validations and documentation in some editors.',
            ),
            v.metadata({ examples: [['https://openapi.vercel.sh/vercel.json']] }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(253))), v.maxLength(50)),
            v.description(
              'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
            ),
            v.metadata({ examples: [['example.vercel.app']] }),
          ),
        ),
        build: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                env: v.pipe(
                  v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
                  v.description(
                    "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
                  ),
                  v.metadata({ examples: [{ A_SECRET: '@a-secret' }], deprecated: true }),
                ),
              }),
            ),
            v.description(
              'An object containing another object with information to be passed to the Build Process',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        buildCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The build command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        builds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  config: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'Optionally, an object including arbitrary metadata to be passed to the Builder',
                      ),
                    ),
                  ),
                  src: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(4096)),
                      v.description(
                        'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                      ),
                    ),
                  ),
                  use: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(128),
            ),
            v.description('A list of build descriptions whose src references valid source files.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        cleanUrls: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
            ),
          ),
        ),
        crons: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  path: v.pipe(v.string(), v.regex(/^\/.*/), v.maxCodePoints(512)),
                  schedule: v.pipe(v.string(), v.maxCodePoints(256)),
                }),
              ),
              v.maxLength(20),
            ),
            v.description(
              'An array of cron jobs that should be created for production Deployments.',
            ),
          ),
        ),
        deploymentId: v.optional(
          v.pipe(
            v.string(),
            v.description('An deployment id for an existing deployment to redeploy'),
          ),
        ),
        devCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The dev command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        env: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
            v.description(
              "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
            ),
            v.metadata({ examples: [{ A_SECRET: '@a-secret' }], deprecated: true }),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.pipe(
                  v.strictObject({
                    data: v.pipe(
                      v.string(),
                      v.description(
                        'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                      ),
                    ),
                    encoding: v.optional(
                      v.pipe(
                        v.picklist(['base64', 'utf-8']),
                        v.description(
                          'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                        ),
                      ),
                    ),
                    file: v.pipe(
                      v.string(),
                      v.description('The file name including the whole path'),
                      v.metadata({ examples: ['folder/file.js'] }),
                    ),
                  }),
                  v.description('Used in the case you want to inline a file inside the request'),
                ),
                v.pipe(
                  v.strictObject({
                    file: v.pipe(
                      v.string(),
                      v.description('The file path relative to the project root'),
                      v.metadata({ examples: ['folder/file.js'] }),
                    ),
                    sha: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The file contents hashed with SHA1, used to check the integrity',
                        ),
                      ),
                    ),
                    size: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The file size in bytes'),
                      ),
                    ),
                  }),
                  v.description(
                    'Used in the case you want to reference a file that was already uploaded',
                  ),
                ),
              ]),
            ),
            v.description('A list of objects with the files to be deployed'),
          ),
        ),
        framework: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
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
              ]),
            ),
            v.description(
              'The framework that is being used for this project. When `null` is used no framework is selected',
            ),
          ),
        ),
        functions: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.strictObject({
                  excludeFiles: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                    ),
                  ),
                  includeFiles: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                    ),
                  ),
                  maxDuration: v.pipe(
                    v.pipe(v.number(), v.minValue(1), v.maxValue(900)),
                    v.description(
                      'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                    ),
                  ),
                  memory: v.pipe(
                    v.pipe(v.number(), v.minValue(128), v.maxValue(3008)),
                    v.description(
                      'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                    ),
                  ),
                  runtime: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('The npm package name of a Runtime, including its version'),
                  ),
                }),
              ),
            ),
            v.description(
              'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
            ),
            v.metadata({ examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }] }),
          ),
        ),
        git: v.optional(
          v.partial(
            v.object({
              deploymentEnabled: v.pipe(
                v.union([v.boolean(), v.record(v.string(), v.boolean())]),
                v.description(
                  'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
                ),
                v.metadata({ examples: [{ main: false }] }),
              ),
            }),
          ),
        ),
        gitMetadata: v.optional(
          v.pipe(
            v.strictObject({
              commitAuthorName: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The name of the author of the commit'),
                  v.metadata({ examples: ['kyliau'] }),
                ),
              ),
              commitMessage: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The commit message'),
                  v.metadata({
                    examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
                  }),
                ),
              ),
              commitRef: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The branch on which the commit was made'),
                  v.metadata({ examples: ['main'] }),
                ),
              ),
              commitSha: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The hash of the commit'),
                  v.metadata({ examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'] }),
                ),
              ),
              dirty: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not there have been modifications to the working tree since the latest commit',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              ),
              remoteUrl: v.pipe(
                v.string(),
                v.description("The git repository's remote origin url"),
                v.metadata({ examples: ['https://github.com/vercel/next.js'] }),
              ),
            }),
            v.description('Populates initial git metadata for different git providers.'),
          ),
        ),
        gitSource: v.optional(
          v.pipe(
            v.union([
              v.object({
                ref: v.string(),
                repoId: v.union([v.number(), v.string()]),
                sha: v.optional(v.string()),
                type: v.literal('github'),
              }),
              v.object({
                org: v.string(),
                ref: v.string(),
                repo: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('github'),
              }),
              v.object({
                projectId: v.union([v.number(), v.string()]),
                ref: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('gitlab'),
              }),
              v.object({
                ref: v.string(),
                repoUuid: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('bitbucket'),
                workspaceUuid: v.optional(v.string()),
              }),
              v.object({
                owner: v.string(),
                ref: v.string(),
                sha: v.optional(v.string()),
                slug: v.string(),
                type: v.literal('bitbucket'),
              }),
            ]),
            v.description(
              'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  has: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  headers: v.pipe(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          key: v.pipe(v.string(), v.maxCodePoints(4096)),
                          value: v.pipe(v.string(), v.maxCodePoints(4096)),
                        }),
                      ),
                      v.maxLength(1024),
                    ),
                    v.description('An array of key/value pairs representing each response header.'),
                  ),
                  missing: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  source: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A pattern that matches each incoming pathname (excluding querystring)',
                    ),
                  ),
                }),
              ),
              v.maxLength(1024),
            ),
            v.description('A list of header definitions.'),
          ),
        ),
        ignoreCommand: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
        installCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
            v.description(
              "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
            ),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        monorepoManager: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('A string with the project name used in the deployment URL'),
          v.metadata({ examples: ['my-instant-deployment'] }),
        ),
        outputDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
            ),
            v.metadata({ examples: ['my-deployment-project'] }),
          ),
        ),
        projectSettings: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                buildCommand: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The build command for this project. When `null` is used this value will be automatically detected',
                  ),
                ),
                commandForIgnoringBuildStep: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                devCommand: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The dev command for this project. When `null` is used this value will be automatically detected',
                  ),
                ),
                framework: v.pipe(
                  v.nullable(
                    v.picklist([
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
                    ]),
                  ),
                  v.description(
                    'The framework that is being used for this project. When `null` is used no framework is selected',
                  ),
                ),
                installCommand: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The install command for this project. When `null` is used this value will be automatically detected',
                  ),
                ),
                outputDirectory: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The output directory of the project. When `null` is used this value will be automatically detected',
                  ),
                ),
                rootDirectory: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
                  ),
                ),
                serverlessFunctionRegion: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
                  v.description('The region to deploy Serverless Functions in this project'),
                ),
                skipGitConnectDuringLink: v.pipe(
                  v.boolean(),
                  v.description(
                    'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                  ),
                  v.metadata({ deprecated: true }),
                ),
                sourceFilesOutsideRootDirectory: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates if there are source files outside of the root directory, typically used for monorepos',
                  ),
                ),
              }),
            ),
            v.description(
              'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
            ),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether a deployment's source and logs are available publicly"),
          ),
        ),
        redirects: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  destination: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A location destination defined as an absolute pathname or external URL.',
                    ),
                  ),
                  has: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  missing: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  permanent: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                      ),
                    ),
                  ),
                  source: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A pattern that matches each incoming pathname (excluding querystring).',
                    ),
                  ),
                }),
              ),
              v.maxLength(1024),
            ),
            v.description('A list of redirect definitions.'),
          ),
        ),
        regions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.maxCodePoints(256))),
              v.minLength(1),
              v.maxLength(1000),
            ),
            v.description(
              "An array of the regions the deployment's Serverless Functions should be deployed to",
            ),
            v.metadata({ examples: [['sfo', 'bru']] }),
          ),
        ),
        rewrites: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  destination: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'An absolute pathname to an existing resource or an external URL.',
                    ),
                  ),
                  has: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  missing: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  source: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A pattern that matches each incoming pathname (excluding querystring).',
                    ),
                  ),
                }),
              ),
              v.maxLength(1024),
            ),
            v.description('A list of rewrite definitions.'),
          ),
        ),
        routes: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.union([
                  v.strictObject({
                    caseSensitive: v.optional(v.boolean()),
                    check: v.optional(v.boolean()),
                    continue: v.optional(v.boolean()),
                    dest: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
                    has: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.union([
                              v.strictObject({
                                type: v.pipe(
                                  v.literal('host'),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              }),
                              v.strictObject({
                                key: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'The name of the element contained in the particular type',
                                  ),
                                ),
                                type: v.pipe(
                                  v.picklist(['header', 'cookie', 'query']),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(4096)),
                                    v.description(
                                      'A regular expression used to match the value. Named groups can be used in the destination',
                                    ),
                                  ),
                                ),
                              }),
                            ]),
                          ),
                          v.maxLength(16),
                        ),
                        v.description('An array of requirements that are needed to match'),
                      ),
                    ),
                    headers: v.optional(
                      v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(4096))),
                    ),
                    important: v.optional(v.boolean()),
                    locale: v.optional(
                      v.pipe(
                        v.partial(
                          v.strictObject({
                            cookie: v.pipe(v.string(), v.maxCodePoints(4096)),
                            default: v.pipe(v.string(), v.maxCodePoints(4096)),
                            path: v.pipe(v.string(), v.maxCodePoints(4096)),
                            redirect: v.record(
                              v.string(),
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                        v.check((input) => Object.keys(input).length >= 1),
                      ),
                    ),
                    methods: v.optional(
                      v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(32))), v.maxLength(10)),
                    ),
                    middleware: v.optional(v.number()),
                    middlewarePath: v.optional(v.string()),
                    middlewareRawSrc: v.optional(v.array(v.string())),
                    missing: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.union([
                              v.strictObject({
                                type: v.pipe(
                                  v.literal('host'),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              }),
                              v.strictObject({
                                key: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'The name of the element contained in the particular type',
                                  ),
                                ),
                                type: v.pipe(
                                  v.picklist(['header', 'cookie', 'query']),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(4096)),
                                    v.description(
                                      'A regular expression used to match the value. Named groups can be used in the destination',
                                    ),
                                  ),
                                ),
                              }),
                            ]),
                          ),
                          v.maxLength(16),
                        ),
                        v.description('An array of requirements that are needed to match'),
                      ),
                    ),
                    override: v.optional(v.boolean()),
                    src: v.pipe(v.string(), v.maxCodePoints(4096)),
                    status: v.optional(
                      v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999)),
                    ),
                    user: v.optional(v.boolean()),
                  }),
                  v.strictObject({
                    handle: v.picklist([
                      'error',
                      'filesystem',
                      'hit',
                      'miss',
                      'resource',
                      'rewrite',
                    ]),
                  }),
                ]),
              ),
              v.maxLength(1024),
            ),
            v.description(
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            ),
            v.metadata({
              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
              deprecated: true,
            }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.picklist(['staging', 'production']),
            v.description(
              'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
            ),
          ),
        ),
        trailingSlash: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
            ),
          ),
        ),
        withLatestCommit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          alias: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
            ),
            v.metadata({ examples: [[]] }),
          ),
          aliasAssigned: v.pipe(
            v.boolean(),
            v.description(
              'A boolean that will be true when the aliases from the alias property were assigned successfully',
            ),
            v.metadata({ examples: [true] }),
          ),
          aliasAssignedAt: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
          aliasError: v.optional(
            v.pipe(
              v.nullable(v.object({ code: v.string(), message: v.string() })),
              v.description(
                'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
          aliasFinal: v.optional(v.nullable(v.string())),
          aliasWarning: v.optional(
            v.nullable(
              v.object({
                action: v.optional(v.string()),
                code: v.string(),
                link: v.optional(v.string()),
                message: v.string(),
              }),
            ),
          ),
          automaticAliases: v.optional(v.array(v.string())),
          bootedAt: v.number(),
          build: v.object({
            env: v.pipe(
              v.array(v.string()),
              v.description(
                'The keys of the environment variables that were assigned during the build phase.',
              ),
              v.metadata({ examples: [['MY_ENV_VAR']] }),
            ),
          }),
          buildErrorAt: v.optional(v.number()),
          buildingAt: v.number(),
          builds: v.optional(v.array(v.object({}))),
          canceledAt: v.optional(v.number()),
          checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
          checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
          createdAt: v.pipe(
            v.number(),
            v.description(
              'A number containing the date when the deployment was created in milliseconds',
            ),
            v.metadata({ examples: [1540257589405] }),
          ),
          createdIn: v.pipe(
            v.string(),
            v.description('The region where the deployment was first created'),
            v.metadata({ examples: ['sfo1'] }),
          ),
          creator: v.pipe(
            v.object({
              uid: v.pipe(
                v.string(),
                v.description('The ID of the user that created the deployment'),
                v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
              ),
              username: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The username of the user that created the deployment'),
                  v.metadata({ examples: ['john-doe'] }),
                ),
              ),
            }),
            v.description('Information about the deployment creator'),
          ),
          env: v.pipe(
            v.array(v.string()),
            v.description(
              'The keys of the environment variables that were assigned during runtime',
            ),
            v.metadata({ examples: [['MY_SECRET']] }),
          ),
          errorCode: v.optional(v.string()),
          errorLink: v.optional(v.string()),
          errorMessage: v.optional(v.nullable(v.string())),
          errorStep: v.optional(v.string()),
          functions: v.optional(
            v.pipe(
              v.nullable(
                v.record(
                  v.string(),
                  v.pipe(
                    v.partial(
                      v.object({
                        excludeFiles: v.string(),
                        includeFiles: v.string(),
                        maxDuration: v.number(),
                        memory: v.number(),
                        runtime: v.string(),
                      }),
                    ),
                    v.description('An object used to configure your Serverless Functions'),
                    v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
                  ),
                ),
              ),
              v.description('An object used to configure your Serverless Functions'),
              v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
            ),
          ),
          gitRepo: v.optional(
            v.nullable(
              v.union([
                v.object({
                  defaultBranch: v.string(),
                  name: v.string(),
                  namespace: v.string(),
                  ownerType: v.picklist(['team', 'user']),
                  path: v.string(),
                  private: v.boolean(),
                  projectId: v.number(),
                  type: v.literal('gitlab'),
                  url: v.string(),
                }),
                v.object({
                  defaultBranch: v.string(),
                  name: v.string(),
                  org: v.string(),
                  ownerType: v.picklist(['team', 'user']),
                  path: v.string(),
                  private: v.boolean(),
                  repo: v.string(),
                  repoId: v.number(),
                  repoOwnerId: v.string(),
                  type: v.literal('github'),
                }),
                v.object({
                  defaultBranch: v.string(),
                  name: v.string(),
                  owner: v.string(),
                  ownerType: v.picklist(['team', 'user']),
                  path: v.string(),
                  private: v.boolean(),
                  repoUuid: v.string(),
                  slug: v.string(),
                  type: v.literal('bitbucket'),
                  workspaceUuid: v.string(),
                }),
              ]),
            ),
          ),
          gitSource: v.optional(
            v.union([
              v.object({
                prId: v.optional(v.nullable(v.number())),
                ref: v.optional(v.nullable(v.string())),
                repoId: v.union([v.string(), v.number()]),
                sha: v.optional(v.string()),
                type: v.literal('github'),
              }),
              v.object({
                org: v.string(),
                prId: v.optional(v.nullable(v.number())),
                ref: v.optional(v.nullable(v.string())),
                repo: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('github'),
              }),
              v.object({
                prId: v.optional(v.nullable(v.number())),
                projectId: v.union([v.string(), v.number()]),
                ref: v.optional(v.nullable(v.string())),
                sha: v.optional(v.string()),
                type: v.literal('gitlab'),
              }),
              v.object({
                prId: v.optional(v.nullable(v.number())),
                ref: v.optional(v.nullable(v.string())),
                repoUuid: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('bitbucket'),
                workspaceUuid: v.optional(v.string()),
              }),
              v.object({
                owner: v.string(),
                prId: v.optional(v.nullable(v.number())),
                ref: v.optional(v.nullable(v.string())),
                sha: v.optional(v.string()),
                slug: v.string(),
                type: v.literal('bitbucket'),
              }),
              v.object({
                gitUrl: v.string(),
                ref: v.string(),
                sha: v.string(),
                type: v.literal('custom'),
              }),
              v.object({
                org: v.optional(v.string()),
                ref: v.string(),
                repo: v.optional(v.string()),
                repoId: v.number(),
                sha: v.string(),
                type: v.literal('github'),
              }),
              v.object({
                projectId: v.number(),
                ref: v.string(),
                sha: v.string(),
                type: v.literal('gitlab'),
              }),
              v.object({
                owner: v.optional(v.string()),
                ref: v.string(),
                repoUuid: v.string(),
                sha: v.string(),
                slug: v.optional(v.string()),
                type: v.literal('bitbucket'),
                workspaceUuid: v.string(),
              }),
            ]),
          ),
          id: v.pipe(
            v.string(),
            v.description('A string holding the unique ID of the deployment'),
            v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
          ),
          inspectorUrl: v.pipe(
            v.nullable(v.string()),
            v.description('Vercel URL to inspect the deployment.'),
            v.metadata({
              examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
            }),
          ),
          isInConcurrentBuildsQueue: v.pipe(
            v.boolean(),
            v.description(
              'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
            ),
            v.metadata({ examples: [false] }),
          ),
          lambdas: v.optional(
            v.array(
              v.object({
                createdAt: v.optional(v.number()),
                entrypoint: v.optional(v.nullable(v.string())),
                id: v.string(),
                output: v.array(v.object({ functionName: v.string(), path: v.string() })),
                readyState: v.optional(v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])),
                readyStateAt: v.optional(v.number()),
              }),
            ),
          ),
          meta: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
          monorepoManager: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('An monorepo manager that was used for the deployment'),
              v.metadata({ examples: ['turbo'] }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the project associated with the deployment at the time that the deployment was created',
            ),
            v.metadata({ examples: ['my-project'] }),
          ),
          ownerId: v.pipe(
            v.string(),
            v.description('The unique ID of the user or team the deployment belongs to'),
            v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
          ),
          plan: v.pipe(
            v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
            v.description('The pricing plan the deployment was made under'),
            v.metadata({ examples: ['pro'] }),
          ),
          previewCommentsEnabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether or not preview comments are enabled for the deployment'),
              v.metadata({ examples: [false] }),
            ),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('The ID of the project the deployment is associated with'),
            v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
          ),
          public: v.pipe(
            v.boolean(),
            v.description(
              'A boolean representing if the deployment is public or not. By default this is `false`',
            ),
            v.metadata({ examples: [false] }),
          ),
          readyState: v.pipe(
            v.picklist(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED']),
            v.description(
              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
            ),
            v.metadata({ examples: ['READY'] }),
          ),
          regions: v.pipe(
            v.array(v.string()),
            v.description('The regions the deployment exists in'),
            v.metadata({ examples: [['sfo1']] }),
          ),
          routes: v.pipe(
            v.nullable(
              v.array(
                v.union([
                  v.pipe(
                    v.object({
                      caseSensitive: v.optional(v.boolean()),
                      check: v.optional(v.boolean()),
                      continue: v.optional(v.boolean()),
                      dest: v.optional(v.string()),
                      has: v.optional(
                        v.array(
                          v.union([
                            v.object({ type: v.literal('host'), value: v.string() }),
                            v.object({
                              key: v.string(),
                              type: v.picklist(['header', 'cookie', 'query']),
                              value: v.optional(v.string()),
                            }),
                          ]),
                        ),
                      ),
                      headers: v.optional(v.record(v.string(), v.string())),
                      important: v.optional(v.boolean()),
                      locale: v.optional(
                        v.partial(
                          v.object({
                            cookie: v.string(),
                            redirect: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description(
                                'Construct a type with a set of properties K of type T',
                              ),
                            ),
                          }),
                        ),
                      ),
                      methods: v.optional(v.array(v.string())),
                      middleware: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'A middleware index in the `middleware` key under the build result',
                          ),
                        ),
                      ),
                      middlewarePath: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                          ),
                        ),
                      ),
                      middlewareRawSrc: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('The original middleware matchers.'),
                        ),
                      ),
                      missing: v.optional(
                        v.array(
                          v.union([
                            v.object({ type: v.literal('host'), value: v.string() }),
                            v.object({
                              key: v.string(),
                              type: v.picklist(['header', 'cookie', 'query']),
                              value: v.optional(v.string()),
                            }),
                          ]),
                        ),
                      ),
                      override: v.optional(v.boolean()),
                      src: v.string(),
                      status: v.optional(v.number()),
                    }),
                    v.description(
                      'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                    ),
                    v.metadata({
                      examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                    }),
                  ),
                  v.pipe(
                    v.object({
                      dest: v.optional(v.string()),
                      handle: v.picklist([
                        'filesystem',
                        'hit',
                        'miss',
                        'rewrite',
                        'error',
                        'resource',
                      ]),
                      src: v.optional(v.string()),
                      status: v.optional(v.number()),
                    }),
                    v.description(
                      'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                    ),
                    v.metadata({
                      examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                    }),
                  ),
                  v.pipe(
                    v.object({ continue: v.boolean(), middleware: v.literal(0), src: v.string() }),
                    v.description(
                      'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                    ),
                    v.metadata({
                      examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                    }),
                  ),
                ]),
              ),
            ),
            v.description(
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            ),
            v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
          ),
          source: v.optional(
            v.pipe(
              v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
              v.description('Where was the deployment created from'),
              v.metadata({ examples: ['cli'] }),
            ),
          ),
          target: v.optional(
            v.pipe(
              v.nullable(v.picklist(['production', 'staging'])),
              v.description(
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
          team: v.optional(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the team owner'),
                  v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the team owner'),
                  v.metadata({ examples: ['FSociety'] }),
                ),
                slug: v.pipe(
                  v.string(),
                  v.description('The slug of the team owner'),
                  v.metadata({ examples: ['fsociety'] }),
                ),
              }),
              v.description('The team that owns the deployment if any'),
            ),
          ),
          type: v.literal('LAMBDAS'),
          url: v.pipe(
            v.string(),
            v.description('A string with the unique URL of the deployment'),
            v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
          ),
          userAliases: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'An array of domains that were provided by the user when creating the Deployment.',
              ),
              v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
            ),
          ),
          version: v.pipe(
            v.literal(2),
            v.description('The platform version that was used to create the deployment.'),
            v.metadata({ examples: [2] }),
          ),
        }),
        v.description('The successfully created deployment'),
      ),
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
      v.object({
        idOrUrl: v.pipe(
          v.string(),
          v.description('The unique identifier or hostname of the deployment.'),
          v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
        ),
        withGitRepoInfo: v.optional(
          v.pipe(
            v.string(),
            v.description('Whether to add in gitRepo information.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.pipe(
          v.object({
            alias: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
              ),
              v.metadata({ examples: [[]] }),
            ),
            aliasAssigned: v.pipe(
              v.boolean(),
              v.description(
                'A boolean that will be true when the aliases from the alias property were assigned successfully',
              ),
              v.metadata({ examples: [true] }),
            ),
            aliasAssignedAt: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
            aliasError: v.optional(
              v.pipe(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
                v.description(
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            aliasFinal: v.optional(v.nullable(v.string())),
            aliasWarning: v.optional(
              v.nullable(
                v.object({
                  action: v.optional(v.string()),
                  code: v.string(),
                  link: v.optional(v.string()),
                  message: v.string(),
                }),
              ),
            ),
            automaticAliases: v.optional(v.array(v.string())),
            bootedAt: v.number(),
            build: v.object({
              env: v.pipe(
                v.array(v.string()),
                v.description(
                  'The keys of the environment variables that were assigned during the build phase.',
                ),
                v.metadata({ examples: [['MY_ENV_VAR']] }),
              ),
            }),
            buildErrorAt: v.optional(v.number()),
            buildingAt: v.number(),
            builds: v.optional(v.array(v.object({}))),
            canceledAt: v.optional(v.number()),
            checksConclusion: v.optional(
              v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
            ),
            checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
            createdAt: v.pipe(
              v.number(),
              v.description(
                'A number containing the date when the deployment was created in milliseconds',
              ),
              v.metadata({ examples: [1540257589405] }),
            ),
            createdIn: v.pipe(
              v.string(),
              v.description('The region where the deployment was first created'),
              v.metadata({ examples: ['sfo1'] }),
            ),
            creator: v.pipe(
              v.object({
                uid: v.pipe(
                  v.string(),
                  v.description('The ID of the user that created the deployment'),
                  v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
                ),
                username: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The username of the user that created the deployment'),
                    v.metadata({ examples: ['john-doe'] }),
                  ),
                ),
              }),
              v.description('Information about the deployment creator'),
            ),
            env: v.pipe(
              v.array(v.string()),
              v.description(
                'The keys of the environment variables that were assigned during runtime',
              ),
              v.metadata({ examples: [['MY_SECRET']] }),
            ),
            errorCode: v.optional(v.string()),
            errorLink: v.optional(v.string()),
            errorMessage: v.optional(v.nullable(v.string())),
            errorStep: v.optional(v.string()),
            functions: v.optional(
              v.pipe(
                v.nullable(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.partial(
                        v.object({
                          excludeFiles: v.string(),
                          includeFiles: v.string(),
                          maxDuration: v.number(),
                          memory: v.number(),
                          runtime: v.string(),
                        }),
                      ),
                      v.description('An object used to configure your Serverless Functions'),
                      v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
                    ),
                  ),
                ),
                v.description('An object used to configure your Serverless Functions'),
                v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
              ),
            ),
            gitRepo: v.optional(
              v.nullable(
                v.union([
                  v.object({
                    defaultBranch: v.string(),
                    name: v.string(),
                    namespace: v.string(),
                    ownerType: v.picklist(['team', 'user']),
                    path: v.string(),
                    private: v.boolean(),
                    projectId: v.number(),
                    type: v.literal('gitlab'),
                    url: v.string(),
                  }),
                  v.object({
                    defaultBranch: v.string(),
                    name: v.string(),
                    org: v.string(),
                    ownerType: v.picklist(['team', 'user']),
                    path: v.string(),
                    private: v.boolean(),
                    repo: v.string(),
                    repoId: v.number(),
                    repoOwnerId: v.string(),
                    type: v.literal('github'),
                  }),
                  v.object({
                    defaultBranch: v.string(),
                    name: v.string(),
                    owner: v.string(),
                    ownerType: v.picklist(['team', 'user']),
                    path: v.string(),
                    private: v.boolean(),
                    repoUuid: v.string(),
                    slug: v.string(),
                    type: v.literal('bitbucket'),
                    workspaceUuid: v.string(),
                  }),
                ]),
              ),
            ),
            gitSource: v.optional(
              v.union([
                v.object({
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  repoId: v.union([v.string(), v.number()]),
                  sha: v.optional(v.string()),
                  type: v.literal('github'),
                }),
                v.object({
                  org: v.string(),
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  repo: v.string(),
                  sha: v.optional(v.string()),
                  type: v.literal('github'),
                }),
                v.object({
                  prId: v.optional(v.nullable(v.number())),
                  projectId: v.union([v.string(), v.number()]),
                  ref: v.optional(v.nullable(v.string())),
                  sha: v.optional(v.string()),
                  type: v.literal('gitlab'),
                }),
                v.object({
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  repoUuid: v.string(),
                  sha: v.optional(v.string()),
                  type: v.literal('bitbucket'),
                  workspaceUuid: v.optional(v.string()),
                }),
                v.object({
                  owner: v.string(),
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  sha: v.optional(v.string()),
                  slug: v.string(),
                  type: v.literal('bitbucket'),
                }),
                v.object({
                  gitUrl: v.string(),
                  ref: v.string(),
                  sha: v.string(),
                  type: v.literal('custom'),
                }),
                v.object({
                  org: v.optional(v.string()),
                  ref: v.string(),
                  repo: v.optional(v.string()),
                  repoId: v.number(),
                  sha: v.string(),
                  type: v.literal('github'),
                }),
                v.object({
                  projectId: v.number(),
                  ref: v.string(),
                  sha: v.string(),
                  type: v.literal('gitlab'),
                }),
                v.object({
                  owner: v.optional(v.string()),
                  ref: v.string(),
                  repoUuid: v.string(),
                  sha: v.string(),
                  slug: v.optional(v.string()),
                  type: v.literal('bitbucket'),
                  workspaceUuid: v.string(),
                }),
              ]),
            ),
            id: v.pipe(
              v.string(),
              v.description('A string holding the unique ID of the deployment'),
              v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
            ),
            inspectorUrl: v.pipe(
              v.nullable(v.string()),
              v.description('Vercel URL to inspect the deployment.'),
              v.metadata({
                examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
              }),
            ),
            isInConcurrentBuildsQueue: v.pipe(
              v.boolean(),
              v.description(
                'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
              ),
              v.metadata({ examples: [false] }),
            ),
            lambdas: v.optional(
              v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  entrypoint: v.optional(v.nullable(v.string())),
                  id: v.string(),
                  output: v.array(v.object({ functionName: v.string(), path: v.string() })),
                  readyState: v.optional(
                    v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY']),
                  ),
                  readyStateAt: v.optional(v.number()),
                }),
              ),
            ),
            meta: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.description("An object containing the deployment's metadata"),
                  v.metadata({ examples: [{ foo: 'bar' }] }),
                ),
              ),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
            monorepoManager: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('An monorepo manager that was used for the deployment'),
                v.metadata({ examples: ['turbo'] }),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'The name of the project associated with the deployment at the time that the deployment was created',
              ),
              v.metadata({ examples: ['my-project'] }),
            ),
            ownerId: v.pipe(
              v.string(),
              v.description('The unique ID of the user or team the deployment belongs to'),
              v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
            ),
            plan: v.pipe(
              v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
              v.description('The pricing plan the deployment was made under'),
              v.metadata({ examples: ['pro'] }),
            ),
            previewCommentsEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether or not preview comments are enabled for the deployment'),
                v.metadata({ examples: [false] }),
              ),
            ),
            projectId: v.pipe(
              v.string(),
              v.description('The ID of the project the deployment is associated with'),
              v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
            ),
            public: v.pipe(
              v.boolean(),
              v.description(
                'A boolean representing if the deployment is public or not. By default this is `false`',
              ),
              v.metadata({ examples: [false] }),
            ),
            readyState: v.pipe(
              v.picklist(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED']),
              v.description(
                'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
              ),
              v.metadata({ examples: ['READY'] }),
            ),
            regions: v.pipe(
              v.array(v.string()),
              v.description('The regions the deployment exists in'),
              v.metadata({ examples: [['sfo1']] }),
            ),
            routes: v.pipe(
              v.nullable(
                v.array(
                  v.union([
                    v.pipe(
                      v.object({
                        caseSensitive: v.optional(v.boolean()),
                        check: v.optional(v.boolean()),
                        continue: v.optional(v.boolean()),
                        dest: v.optional(v.string()),
                        has: v.optional(
                          v.array(
                            v.union([
                              v.object({ type: v.literal('host'), value: v.string() }),
                              v.object({
                                key: v.string(),
                                type: v.picklist(['header', 'cookie', 'query']),
                                value: v.optional(v.string()),
                              }),
                            ]),
                          ),
                        ),
                        headers: v.optional(v.record(v.string(), v.string())),
                        important: v.optional(v.boolean()),
                        locale: v.optional(
                          v.partial(
                            v.object({
                              cookie: v.string(),
                              redirect: v.pipe(
                                v.record(v.string(), v.string()),
                                v.description(
                                  'Construct a type with a set of properties K of type T',
                                ),
                              ),
                            }),
                          ),
                        ),
                        methods: v.optional(v.array(v.string())),
                        middleware: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'A middleware index in the `middleware` key under the build result',
                            ),
                          ),
                        ),
                        middlewarePath: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                            ),
                          ),
                        ),
                        middlewareRawSrc: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description('The original middleware matchers.'),
                          ),
                        ),
                        missing: v.optional(
                          v.array(
                            v.union([
                              v.object({ type: v.literal('host'), value: v.string() }),
                              v.object({
                                key: v.string(),
                                type: v.picklist(['header', 'cookie', 'query']),
                                value: v.optional(v.string()),
                              }),
                            ]),
                          ),
                        ),
                        override: v.optional(v.boolean()),
                        src: v.string(),
                        status: v.optional(v.number()),
                      }),
                      v.description(
                        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                      ),
                      v.metadata({
                        examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                      }),
                    ),
                    v.pipe(
                      v.object({
                        dest: v.optional(v.string()),
                        handle: v.picklist([
                          'filesystem',
                          'hit',
                          'miss',
                          'rewrite',
                          'error',
                          'resource',
                        ]),
                        src: v.optional(v.string()),
                        status: v.optional(v.number()),
                      }),
                      v.description(
                        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                      ),
                      v.metadata({
                        examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                      }),
                    ),
                    v.pipe(
                      v.object({
                        continue: v.boolean(),
                        middleware: v.literal(0),
                        src: v.string(),
                      }),
                      v.description(
                        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                      ),
                      v.metadata({
                        examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                      }),
                    ),
                  ]),
                ),
              ),
              v.description(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
              v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
            ),
            source: v.optional(
              v.pipe(
                v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
                v.description('Where was the deployment created from'),
                v.metadata({ examples: ['cli'] }),
              ),
            ),
            target: v.optional(
              v.pipe(
                v.nullable(v.picklist(['production', 'staging'])),
                v.description(
                  'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            team: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the team owner'),
                    v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the team owner'),
                    v.metadata({ examples: ['FSociety'] }),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('The slug of the team owner'),
                    v.metadata({ examples: ['fsociety'] }),
                  ),
                }),
                v.description('The team that owns the deployment if any'),
              ),
            ),
            type: v.literal('LAMBDAS'),
            url: v.pipe(
              v.string(),
              v.description('A string with the unique URL of the deployment'),
              v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
            ),
            userAliases: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of domains that were provided by the user when creating the Deployment.',
                ),
                v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
              ),
            ),
            version: v.pipe(
              v.literal(2),
              v.description('The platform version that was used to create the deployment.'),
              v.metadata({ examples: [2] }),
            ),
          }),
          v.description('The deployment including both public and private information'),
        ),
        v.pipe(
          v.object({
            alias: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
              ),
              v.metadata({ examples: [[]] }),
            ),
            aliasAssigned: v.pipe(
              v.boolean(),
              v.description(
                'A boolean that will be true when the aliases from the alias property were assigned successfully',
              ),
              v.metadata({ examples: [true] }),
            ),
            aliasError: v.optional(
              v.pipe(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
                v.description(
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            aliasFinal: v.optional(v.nullable(v.string())),
            aliasWarning: v.optional(
              v.nullable(
                v.object({
                  action: v.optional(v.string()),
                  code: v.string(),
                  link: v.optional(v.string()),
                  message: v.string(),
                }),
              ),
            ),
            automaticAliases: v.optional(v.array(v.string())),
            bootedAt: v.number(),
            buildErrorAt: v.optional(v.number()),
            buildingAt: v.number(),
            canceledAt: v.optional(v.number()),
            checksConclusion: v.optional(
              v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
            ),
            checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
            createdAt: v.pipe(
              v.number(),
              v.description(
                'A number containing the date when the deployment was created in milliseconds',
              ),
              v.metadata({ examples: [1540257589405] }),
            ),
            creator: v.pipe(
              v.object({
                uid: v.pipe(
                  v.string(),
                  v.description('The ID of the user that created the deployment'),
                  v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
                ),
                username: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The username of the user that created the deployment'),
                    v.metadata({ examples: ['john-doe'] }),
                  ),
                ),
              }),
              v.description('Information about the deployment creator'),
            ),
            errorCode: v.optional(v.string()),
            errorLink: v.optional(v.string()),
            errorMessage: v.optional(v.nullable(v.string())),
            errorStep: v.optional(v.string()),
            gitSource: v.optional(
              v.union([
                v.object({
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  repoId: v.union([v.string(), v.number()]),
                  sha: v.optional(v.string()),
                  type: v.literal('github'),
                }),
                v.object({
                  org: v.string(),
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  repo: v.string(),
                  sha: v.optional(v.string()),
                  type: v.literal('github'),
                }),
                v.object({
                  prId: v.optional(v.nullable(v.number())),
                  projectId: v.union([v.string(), v.number()]),
                  ref: v.optional(v.nullable(v.string())),
                  sha: v.optional(v.string()),
                  type: v.literal('gitlab'),
                }),
                v.object({
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  repoUuid: v.string(),
                  sha: v.optional(v.string()),
                  type: v.literal('bitbucket'),
                  workspaceUuid: v.optional(v.string()),
                }),
                v.object({
                  owner: v.string(),
                  prId: v.optional(v.nullable(v.number())),
                  ref: v.optional(v.nullable(v.string())),
                  sha: v.optional(v.string()),
                  slug: v.string(),
                  type: v.literal('bitbucket'),
                }),
                v.object({
                  gitUrl: v.string(),
                  ref: v.string(),
                  sha: v.string(),
                  type: v.literal('custom'),
                }),
                v.object({
                  org: v.optional(v.string()),
                  ref: v.string(),
                  repo: v.optional(v.string()),
                  repoId: v.number(),
                  sha: v.string(),
                  type: v.literal('github'),
                }),
                v.object({
                  projectId: v.number(),
                  ref: v.string(),
                  sha: v.string(),
                  type: v.literal('gitlab'),
                }),
                v.object({
                  owner: v.optional(v.string()),
                  ref: v.string(),
                  repoUuid: v.string(),
                  sha: v.string(),
                  slug: v.optional(v.string()),
                  type: v.literal('bitbucket'),
                  workspaceUuid: v.string(),
                }),
              ]),
            ),
            id: v.pipe(
              v.string(),
              v.description('A string holding the unique ID of the deployment'),
              v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
            ),
            lambdas: v.optional(
              v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  entrypoint: v.optional(v.nullable(v.string())),
                  id: v.string(),
                  output: v.array(v.object({ functionName: v.string(), path: v.string() })),
                  readyState: v.optional(
                    v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY']),
                  ),
                  readyStateAt: v.optional(v.number()),
                }),
              ),
            ),
            meta: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.description("An object containing the deployment's metadata"),
                  v.metadata({ examples: [{ foo: 'bar' }] }),
                ),
              ),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'The name of the project associated with the deployment at the time that the deployment was created',
              ),
              v.metadata({ examples: ['my-project'] }),
            ),
            previewCommentsEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether or not preview comments are enabled for the deployment'),
                v.metadata({ examples: [false] }),
              ),
            ),
            public: v.pipe(
              v.boolean(),
              v.description(
                'A boolean representing if the deployment is public or not. By default this is `false`',
              ),
              v.metadata({ examples: [false] }),
            ),
            readyState: v.pipe(
              v.picklist(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED']),
              v.description(
                'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
              ),
              v.metadata({ examples: ['READY'] }),
            ),
            regions: v.pipe(
              v.array(v.string()),
              v.description('The regions the deployment exists in'),
              v.metadata({ examples: [['sfo1']] }),
            ),
            source: v.optional(
              v.pipe(
                v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
                v.description('Where was the deployment created from'),
                v.metadata({ examples: ['cli'] }),
              ),
            ),
            target: v.optional(
              v.pipe(
                v.nullable(v.picklist(['production', 'staging'])),
                v.description(
                  'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            team: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the team owner'),
                    v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the team owner'),
                    v.metadata({ examples: ['FSociety'] }),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('The slug of the team owner'),
                    v.metadata({ examples: ['fsociety'] }),
                  ),
                }),
                v.description('The team that owns the deployment if any'),
              ),
            ),
            type: v.literal('LAMBDAS'),
            url: v.pipe(
              v.string(),
              v.description('A string with the unique URL of the deployment'),
              v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
            ),
            userAliases: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of domains that were provided by the user when creating the Deployment.',
                ),
                v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
              ),
            ),
            version: v.pipe(
              v.literal(2),
              v.description('The platform version that was used to create the deployment.'),
              v.metadata({ examples: [2] }),
            ),
          }),
          v.description('The deployment including only public information'),
        ),
      ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the deployment to be deleted'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
            ),
            v.metadata({ examples: ['https://files-orcin-xi.vercel.app/'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        state: v.pipe(
          v.literal('DELETED'),
          v.description('A constant with the final state of the deployment.'),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The removed deployment ID.'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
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
      v.object({
        aliasId: v.pipe(
          v.union([v.string()]),
          v.description('The ID or alias that will be removed'),
          v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({ status: v.literal('SUCCESS') })),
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
      v.object({
        idOrUrl: v.pipe(
          v.string(),
          v.description('The unique identifier or hostname of the deployment.'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
        direction: v.optional(
          v.pipe(
            v.optional(v.picklist(['backward', 'forward']), 'forward'),
            v.description('Order of the returned events based on the timestamp.'),
            v.metadata({ examples: ['backward'] }),
          ),
        ),
        follow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.description('When enabled, this endpoint will return live events as they happen.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Maximum number of events to return. Provide `-1` to return all available logs.',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Deployment build ID.'),
            v.metadata({ examples: ['bld_cotnkcr76'] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp for when build logs should be pulled from.'),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp for when the build logs should be pulled up until.'),
            v.metadata({ examples: [1540106318643] }),
          ),
        ),
        statusCode: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.string(),
            ]),
            v.description('HTTP status code range to filter events by.'),
            v.metadata({ examples: ['5xx'] }),
          ),
        ),
        delimiter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        builds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.union([
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              serial: v.string(),
              text: v.optional(v.string()),
            }),
            type: v.literal('command'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              serial: v.string(),
            }),
            type: v.literal('deployment-state'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              serial: v.string(),
            }),
            type: v.literal('delimiter'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              created: v.number(),
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              serial: v.string(),
              text: v.optional(v.string()),
            }),
            type: v.literal('exit'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              requestId: v.optional(v.string()),
              serial: v.string(),
              text: v.optional(v.string()),
            }),
            type: v.literal('middleware'),
          }),
          v.object({
            created: v.number(),
            payload: v.object({
              date: v.number(),
              deploymentId: v.string(),
              id: v.string(),
              info: v.object({
                entrypoint: v.optional(v.string()),
                name: v.string(),
                path: v.optional(v.string()),
                step: v.optional(v.string()),
                type: v.string(),
              }),
              requestId: v.optional(v.string()),
              serial: v.string(),
              statusCode: v.optional(v.number()),
              text: v.optional(v.string()),
            }),
            type: v.picklist([
              'delimiter',
              'command',
              'stdout',
              'stderr',
              'exit',
              'deployment-state',
              'middleware',
              'middleware-invocation',
              'edge-function-invocation',
              'fatal',
            ]),
          }),
        ]),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        aliases: v.pipe(
          v.array(
            v.pipe(
              v.object({
                alias: v.pipe(
                  v.string(),
                  v.description(
                    'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                  ),
                  v.metadata({ examples: ['my-alias.vercel.app'] }),
                ),
                created: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date when the alias was created'),
                  v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
                ),
                protectionBypass: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Construct a type with a set of properties K of type T'),
                  ),
                ),
                redirect: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Target destination domain for redirect when the alias is a redirect',
                    ),
                  ),
                ),
                uid: v.pipe(
                  v.string(),
                  v.description('The unique identifier of the alias'),
                  v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
                ),
              }),
              v.description('A list of the aliases assigned to the deployment'),
            ),
          ),
          v.description('A list of the aliases assigned to the deployment'),
        ),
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
      v.object({
        id: v.pipe(
          v.union([v.string()]),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
        teamId: v.optional(v.string()),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description('The alias we want to assign to the deployment defined in the URL'),
            v.metadata({ examples: ['my-alias.vercel.app'] }),
          ),
        ),
        redirect: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        alias: v.pipe(
          v.string(),
          v.description('The assigned alias name'),
          v.metadata({ examples: ['my-alias.vercel.app'] }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the alias was created'),
          v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
        ),
        oldDeploymentId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The unique identifier of the previously aliased deployment, only received when the alias was used before',
            ),
            v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
          ),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The unique identifier of the alias'),
          v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
        ),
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
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The domain used to create the DNS record.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
        type: v.pipe(
          v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          v.description('The type of record, it could be one of the valid DNS records.'),
        ),
      }),
    )
    .output(
      v.union([
        v.object({ uid: v.string(), updated: v.number() }),
        v.object({
          uid: v.pipe(
            v.string(),
            v.description('The id of the newly created DNS record'),
            v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
          ),
        }),
      ]),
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
    .input(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        recordId: v.pipe(v.string(), v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] })),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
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
    .input(v.object({ teamId: v.optional(v.string()) }))
    .output(
      v.union([
        v.object({
          urls: v.pipe(
            v.array(v.string()),
            v.description('Array of URLs where the file was updated'),
            v.metadata({ examples: [['example-upload.aws.com']] }),
          ),
        }),
        v.object({}),
      ]),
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
    .input(v.object({ teamId: v.optional(v.string()) }))
    .output(
      v.array(
        v.object({
          branch: v.optional(
            v.pipe(
              v.string(),
              v.description('The branch regexp of log drain'),
              v.metadata({ examples: ['feature/*'] }),
            ),
          ),
          clientId: v.optional(
            v.pipe(
              v.string(),
              v.description('The oauth2 client application id that created this log drain'),
              v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
            ),
          ),
          configurationId: v.optional(
            v.pipe(
              v.string(),
              v.description('The client configuration this log drain was created with'),
              v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
            ),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description('A timestamp that tells you when the log drain was created'),
            v.metadata({ examples: [1558531915505] }),
          ),
          createdFrom: v.optional(
            v.pipe(
              v.picklist(['self-served', 'integration']),
              v.description('Whether the log drain was created by an integration or by a user'),
              v.metadata({ examples: ['integration'] }),
            ),
          ),
          deliveryFormat: v.optional(
            v.pipe(
              v.picklist(['json', 'ndjson', 'syslog']),
              v.description('The delivery log format'),
              v.metadata({ examples: ['json'] }),
            ),
          ),
          environment: v.optional(
            v.pipe(
              v.picklist(['production', 'preview']),
              v.description('The environment of log drain'),
              v.metadata({ examples: ['production'] }),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Construct a type with a set of properties K of type T'),
              v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the log drain. Always prefixed with `ld_`'),
            v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the log drain'),
            v.metadata({ examples: ['My first log drain'] }),
          ),
          ownerId: v.pipe(
            v.string(),
            v.description(
              'The identifier of the team or user whose events will trigger the log drain',
            ),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
          projectId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
            ),
          ),
          projectIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The identifier of the projects this log drain is associated with'),
              v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
            ),
          ),
          sources: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                  v.description(
                    'The sources from which logs are currently being delivered to this log drain.',
                  ),
                  v.metadata({ examples: [['build', 'edge']] }),
                ),
              ),
              v.description(
                'The sources from which logs are currently being delivered to this log drain.',
              ),
              v.metadata({ examples: [['build', 'edge']] }),
            ),
          ),
          type: v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The type of log format'),
            v.metadata({ examples: ['json'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description('The URL to call when logs are generated'),
            v.metadata({ examples: ['https://example.com/log-drain'] }),
          ),
        }),
      ),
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
      v.object({
        teamId: v.optional(v.string()),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        deliveryFormat: v.optional(
          v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The delivery log format'),
            v.metadata({ examples: ['json'] }),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Headers to be sent together with the request'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
          v.description('The name of the log drain'),
          v.metadata({ examples: ['My first log drain'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
            v.description(
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            ),
            v.metadata({ examples: ['a1Xsfd325fXcs'] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.regex(/^(https?|syslog\\+tls|syslog):\/\//)),
          v.description(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          ),
          v.metadata({ examples: ['https://example.com/log-drain'] }),
        ),
      }),
    )
    .output(
      v.object({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description('The oauth2 client application id that created this log drain'),
            v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
          ),
        ),
        configurationId: v.optional(
          v.pipe(
            v.string(),
            v.description('The client configuration this log drain was created with'),
            v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
          ),
        ),
        createdAt: v.pipe(
          v.number(),
          v.description('A timestamp that tells you when the log drain was created'),
          v.metadata({ examples: [1558531915505] }),
        ),
        createdFrom: v.optional(
          v.pipe(
            v.picklist(['self-served', 'integration']),
            v.description('Whether the log drain was created by an integration or by a user'),
            v.metadata({ examples: ['integration'] }),
          ),
        ),
        deliveryFormat: v.optional(
          v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The delivery log format'),
            v.metadata({ examples: ['json'] }),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
            v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the log drain. Always prefixed with `ld_`'),
          v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the log drain'),
          v.metadata({ examples: ['My first log drain'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the team or user whose events will trigger the log drain',
          ),
          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
        ),
        projectId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
          ),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The identifier of the projects this log drain is associated with'),
            v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                v.description(
                  'The sources from which logs are currently being delivered to this log drain.',
                ),
                v.metadata({ examples: [['build', 'edge']] }),
              ),
            ),
            v.description(
              'The sources from which logs are currently being delivered to this log drain.',
            ),
            v.metadata({ examples: [['build', 'edge']] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['json', 'ndjson', 'syslog']),
          v.description('The type of log format'),
          v.metadata({ examples: ['json'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL to call when logs are generated'),
          v.metadata({ examples: ['https://example.com/log-drain'] }),
        ),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The name or the unique identifier to which the secret belongs to.'),
          v.metadata({ examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        created: v.pipe(
          v.number(),
          v.description('The date when the secret was created.'),
          v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the deleted secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The unique identifier of the deleted secret.'),
          v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
        ),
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
      v.object({
        name: v.string(),
        teamId: v.optional(v.string()),
        decryptable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the secret value can be decrypted after it has been created.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Associate a secret to a project.'),
            v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'], deprecated: true }),
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the new secret.'),
          v.metadata({ examples: ['some secret value'] }),
        ),
      }),
    )
    .output(
      v.object({
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the secret was created.'),
          v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
        ),
        createdAt: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp for when the secret was created.'),
            v.metadata({ examples: [1609492210000] }),
          ),
        ),
        decryptable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the secret value can be decrypted after it has been created.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the project which the secret belongs to.'),
            v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
          ),
        ),
        teamId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the team the secret was created for.'),
            v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
          ),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The unique identifier of the secret.'),
          v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the user who created the secret.'),
            v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
          ),
        ),
        value: v.partial(v.object({ data: v.array(v.number()), type: v.literal('Buffer') })),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Enables basic storage and retrieval of dates and times.'),
        ),
        name: v.string(),
        oldName: v.string(),
        uid: v.string(),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of Teams which may be returned.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp (in milliseconds) to only include Teams created since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp (in milliseconds) to only include Teams created until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          pagination: PaginationSchema,
          teams: v.array(v.union([TeamSchema, TeamLimitedSchema])),
        }),
        v.description('A paginated list of teams.'),
      ),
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
    .input(v.object({ teamId: v.string(), slug: v.optional(v.string()) }))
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
      v.object({
        teamId: v.string(),
        avatar: v.optional(
          v.pipe(v.string(), v.description('The hash value of an uploaded image.')),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(140)),
            v.description('A short text that describes the team.'),
            v.metadata({
              examples: ['Our mission is to make cloud computing accessible to everyone'],
            }),
          ),
        ),
        emailDomain: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['example.com'] })),
        ),
        enablePreviewFeedback: v.optional(
          v.pipe(
            v.string(),
            v.description('Enable preview comments: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
        ),
        migrateExistingEnvVariablesToSensitive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Runs a task that migrates all existing environment variables to sensitive environment variables.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the team.'),
            v.metadata({ examples: ['My Team'] }),
          ),
        ),
        previewDeploymentSuffix: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description('Suffix that will be used for all preview deployments.'),
            v.metadata({ examples: ['example.dev'] }),
          ),
        ),
        regenerateInviteCode: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Create a new invite code and replace the current one.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        remoteCaching: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable remote caching for the team.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('Whether or not remote caching is enabled for the team'),
          ),
        ),
        saml: v.optional(
          v.partial(
            v.strictObject({
              enforced: v.pipe(
                v.boolean(),
                v.description('Require that members of the team use SAML Single Sign-On.'),
                v.metadata({ examples: [true] }),
              ),
              roles: v.record(
                v.string(),
                v.picklist(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              ),
            }),
          ),
        ),
        sensitiveEnvironmentVariablePolicy: v.optional(
          v.pipe(
            v.string(),
            v.description('Sensitive environment variable policy: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.string(),
            v.description('A new slug for the team.'),
            v.metadata({ examples: ['my-team'] }),
          ),
        ),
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
      v.object({
        teamId: v.string(),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit how many teams should be returned'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp in milliseconds to only include members added since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp in milliseconds to only include members added until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.string(),
            v.description('Search team members by their name, username, and email.'),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER']),
            v.description('Only return members with the specified team role.'),
            v.metadata({ examples: ['OWNER'] }),
          ),
        ),
        excludeProject: v.optional(
          v.pipe(v.string(), v.description('Exclude members who belong to the specified project.')),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          emailInviteCodes: v.optional(
            v.array(
              v.object({
                createdAt: v.optional(v.number()),
                email: v.optional(v.string()),
                id: v.string(),
                isDSyncUser: v.boolean(),
                role: v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              }),
            ),
          ),
          members: v.array(
            v.object({
              accessRequestedAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'Timestamp in milliseconds for when this team member was accepted by an owner.',
                  ),
                  v.metadata({ examples: [1588820733602] }),
                ),
              ),
              avatar: v.optional(
                v.pipe(
                  v.string(),
                  v.description('ID of the file for the Avatar of this member.'),
                  v.metadata({ examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'] }),
                ),
              ),
              bitbucket: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      accountId: v.string(),
                      email: v.string(),
                      login: v.string(),
                      userId: v.number(),
                    }),
                  ),
                  v.description('Information about the Bitbucket account of this user.'),
                ),
              ),
              confirmed: v.pipe(
                v.boolean(),
                v.description('Boolean that indicates if this member was confirmed by an owner.'),
                v.metadata({ examples: [true] }),
              ),
              createdAt: v.pipe(
                v.number(),
                v.description('Timestamp in milliseconds when this member was added.'),
                v.metadata({ examples: [1588720733602] }),
              ),
              email: v.pipe(
                v.string(),
                v.description('The email of this member.'),
                v.metadata({ examples: ['jane.doe@example.com'] }),
              ),
              github: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      accountId: v.string(),
                      email: v.string(),
                      login: v.string(),
                      userId: v.number(),
                    }),
                  ),
                  v.description('Information about the GitHub account for this user.'),
                ),
              ),
              gitlab: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      accountId: v.string(),
                      email: v.string(),
                      login: v.string(),
                      userId: v.number(),
                    }),
                  ),
                  v.description('Information about the GitLab account of this user.'),
                ),
              ),
              joinedFrom: v.optional(
                v.pipe(
                  v.object({
                    commitId: v.optional(v.string()),
                    dsyncConnectedAt: v.optional(v.number()),
                    dsyncUserId: v.optional(v.string()),
                    gitUserId: v.optional(v.union([v.string(), v.number()])),
                    gitUserLogin: v.optional(v.string()),
                    idpUserId: v.optional(v.string()),
                    origin: v.picklist([
                      'import',
                      'gitlab',
                      'bitbucket',
                      'github',
                      'mail',
                      'link',
                      'teams',
                      'saml',
                      'dsync',
                      'feedback',
                    ]),
                    repoId: v.optional(v.string()),
                    repoPath: v.optional(v.string()),
                    ssoConnectedAt: v.optional(v.number()),
                    ssoUserId: v.optional(v.string()),
                  }),
                  v.description(
                    'Map with information about the members origin if they joined by requesting access.',
                  ),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The name of this user.'),
                  v.metadata({ examples: ['Jane Doe'] }),
                ),
              ),
              role: v.pipe(
                v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
                v.description('Role of this user in the team.'),
                v.metadata({ examples: ['OWNER'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.description('The ID of this user.'),
                v.metadata({ examples: ['zTuNVUXEAvvnNN3IaqinkyMw'] }),
              ),
              username: v.pipe(
                v.string(),
                v.description('The unique username of this user.'),
                v.metadata({ examples: ['jane-doe'] }),
              ),
            }),
          ),
          pagination: v.object({
            count: v.pipe(
              v.number(),
              v.description('Amount of items in the current page.'),
              v.metadata({ examples: [20] }),
            ),
            hasNext: v.boolean(),
            next: v.pipe(
              v.nullable(v.number()),
              v.description('Timestamp that must be used to request the next page.'),
              v.metadata({ examples: [1540095775951] }),
            ),
            prev: v.pipe(
              v.nullable(v.number()),
              v.description('Timestamp that must be used to request the previous page.'),
              v.metadata({ examples: [1540095775951] }),
            ),
          }),
        }),
        v.description('Paginated list of members for the team.'),
      ),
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
      v.pipe(
        v.object({ user: v.union([AuthUserSchema, AuthUserLimitedSchema]) }),
        v.description('Successful response.'),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of items which may be returned.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp to only include items created since then.'),
            v.metadata({ examples: ['2019-12-08T10:00:38.976Z'] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp to only include items created until then.'),
            v.metadata({ examples: ['2019-12-09T23:00:38.976Z'] }),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-delimited list of event \\"types\\" to filter the results by.'),
            v.metadata({ examples: ['login,team-member-join,domain-buy'] }),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When retrieving events for a Team, the `userId` parameter may be specified to filter events generated by a specific member of the Team.',
            ),
            v.metadata({ examples: ['aeIInYVk59zbFF2SxfyxxmuO'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          events: v.pipe(
            v.array(UserEventSchema),
            v.description('Array of events generated by the User.'),
          ),
        }),
        v.description('Successful response.'),
      ),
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
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter out secrets based on comma separated secret ids.'),
            v.metadata({
              examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k,sec_fGc5iV0rV3ZSrFrHiruRnouQ'],
              deprecated: true,
            }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter out secrets that belong to a project.'),
            v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'], deprecated: true }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        pagination: PaginationSchema,
        secrets: v.array(
          v.pipe(
            v.object({
              created: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date when the secret was created.'),
                v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
              ),
              createdAt: v.optional(
                v.pipe(
                  v.number(),
                  v.description('Timestamp for when the secret was created.'),
                  v.metadata({ examples: [1609492210000] }),
                ),
              ),
              decryptable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the secret value can be decrypted after it has been created.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the secret.'),
                v.metadata({ examples: ['my-api-key'] }),
              ),
              projectId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The unique identifier of the project which the secret belongs to.',
                  ),
                  v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
                ),
              ),
              teamId: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The unique identifier of the team the secret was created for.'),
                  v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                ),
              ),
              uid: v.pipe(
                v.string(),
                v.description('The unique identifier of the secret.'),
                v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
              ),
              userId: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The unique identifier of the user who created the secret.'),
                  v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
                ),
              ),
              value: v.optional(v.pipe(v.string(), v.description('The value of the secret.'))),
            }),
            v.description('Data representing a secret.'),
          ),
        ),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The name or the unique identifier to which the secret belongs to.'),
          v.metadata({ examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'] }),
        ),
        decrypt: v.optional(
          v.pipe(
            v.picklist(['true', 'false']),
            v.description(
              'Whether to try to decrypt the value of the secret. Only works if `decryptable` has been set to `true` when the secret was created.',
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date when the secret was created.'),
            v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
          ),
          createdAt: v.optional(
            v.pipe(
              v.number(),
              v.description('Timestamp for when the secret was created.'),
              v.metadata({ examples: [1609492210000] }),
            ),
          ),
          decryptable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the secret value can be decrypted after it has been created.',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the secret.'),
            v.metadata({ examples: ['my-api-key'] }),
          ),
          projectId: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of the project which the secret belongs to.'),
              v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
            ),
          ),
          teamId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('The unique identifier of the team the secret was created for.'),
              v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
            ),
          ),
          uid: v.pipe(
            v.string(),
            v.description('The unique identifier of the secret.'),
            v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
          ),
          userId: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of the user who created the secret.'),
              v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
            ),
          ),
          value: v.optional(v.pipe(v.string(), v.description('The value of the secret.'))),
        }),
        v.description('Data representing a secret.'),
      ),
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
    .input(v.object({ teamId: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.object({
          bearerToken: v.pipe(
            v.string(),
            v.description(
              "The authentication token's actual value. This token is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
            ),
            v.metadata({ examples: ['uRKJSTt0L4RaSkiMj41QTkxM'] }),
          ),
          token: AuthTokenSchema,
        }),
        v.description('Successful response.'),
      ),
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
      v.object({
        tokenId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the token to invalidate. The special value \\"current\\" may be supplied, which invalidates the token that the HTTP request was authenticated with.',
          ),
          v.metadata({
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          tokenId: v.pipe(
            v.string(),
            v.description('The unique identifier of the token that was deleted.'),
            v.metadata({
              examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
            }),
          ),
        }),
        v.description('Authentication token successfully deleted.'),
      ),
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
      v.object({
        domain: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
              v.string(),
            ]),
            v.description('Get only aliases of the given domain name'),
            v.metadata({ examples: ['my-test-domain.com'] }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get only aliases created after the provided timestamp'),
            v.metadata({ examples: [1540095775951], deprecated: true }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of aliases to list from a request'),
            v.metadata({ examples: [10] }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter aliases from the given `projectId`'),
            v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get aliases created after this JavaScript timestamp'),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get aliases created before this JavaScript timestamp'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        rollbackDeploymentId: v.optional(
          v.pipe(
            v.string(),
            v.description('Get aliases that would be rolled back for the given deployment'),
            v.metadata({ examples: ['dpl_XXX'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        aliases: v.array(
          v.object({
            alias: v.pipe(
              v.string(),
              v.description(
                'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
              ),
              v.metadata({ examples: ['my-alias.vercel.app'] }),
            ),
            created: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date when the alias was created'),
              v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
            ),
            createdAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The date when the alias was created in milliseconds since the UNIX epoch',
                ),
                v.metadata({ examples: [1540095775941] }),
              ),
            ),
            creator: v.optional(
              v.pipe(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description('Email of the user who created the alias'),
                    v.metadata({ examples: ['john-doe@gmail.com'] }),
                  ),
                  uid: v.pipe(
                    v.string(),
                    v.description('ID of the user who created the alias'),
                    v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
                  ),
                  username: v.pipe(
                    v.string(),
                    v.description('Username of the user who created the alias'),
                    v.metadata({ examples: ['john-doe'] }),
                  ),
                }),
                v.description('Information of the user who created the alias'),
              ),
            ),
            deletedAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The date when the alias was deleted in milliseconds since the UNIX epoch',
                ),
                v.metadata({ examples: [1540095775941] }),
              ),
            ),
            deployment: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The deployment unique identifier'),
                    v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
                  ),
                  meta: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The deployment metadata'),
                      v.metadata({ examples: [{}] }),
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The deployment unique URL'),
                    v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
                  ),
                }),
                v.description('A map with the deployment ID, URL and metadata'),
              ),
            ),
            deploymentId: v.pipe(
              v.nullable(v.string()),
              v.description('The deployment ID'),
              v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
            ),
            projectId: v.pipe(
              v.nullable(v.string()),
              v.description('The unique identifier of the project'),
              v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
            ),
            protectionBypass: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Construct a type with a set of properties K of type T'),
              ),
            ),
            redirect: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Target destination domain for redirect when the alias is a redirect',
                ),
              ),
            ),
            redirectStatusCode: v.optional(
              v.pipe(
                v.nullable(
                  v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)]),
                ),
                v.description('Status code to be used on redirect'),
              ),
            ),
            uid: v.pipe(v.string(), v.description('The unique identifier of the alias')),
            updatedAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The date when the alias was updated in milliseconds since the UNIX epoch',
                ),
                v.metadata({ examples: [1540095775941] }),
              ),
            ),
          }),
        ),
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
      v.object({
        idOrAlias: v.pipe(
          v.string(),
          v.description('The alias or alias ID to be retrieved'),
          v.metadata({ examples: ['example.vercel.app'] }),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get the alias only if it was created after the provided timestamp'),
            v.metadata({ examples: [1540095775951], deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Get the alias only if it is assigned to the provided project ID'),
            v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get the alias only if it was created after this JavaScript timestamp'),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get the alias only if it was created before this JavaScript timestamp'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        alias: v.pipe(
          v.string(),
          v.description('The alias name, it could be a `.vercel.app` subdomain or a custom domain'),
          v.metadata({ examples: ['my-alias.vercel.app'] }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the alias was created'),
          v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
        ),
        createdAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The date when the alias was created in milliseconds since the UNIX epoch',
            ),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('Email of the user who created the alias'),
                v.metadata({ examples: ['john-doe@gmail.com'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.description('ID of the user who created the alias'),
                v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
              ),
              username: v.pipe(
                v.string(),
                v.description('Username of the user who created the alias'),
                v.metadata({ examples: ['john-doe'] }),
              ),
            }),
            v.description('Information of the user who created the alias'),
          ),
        ),
        deletedAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The date when the alias was deleted in milliseconds since the UNIX epoch',
            ),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        deployment: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The deployment unique identifier'),
                v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
              ),
              meta: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The deployment metadata'),
                  v.metadata({ examples: [{}] }),
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description('The deployment unique URL'),
                v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
              ),
            }),
            v.description('A map with the deployment ID, URL and metadata'),
          ),
        ),
        deploymentId: v.pipe(
          v.nullable(v.string()),
          v.description('The deployment ID'),
          v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
        ),
        projectId: v.pipe(
          v.nullable(v.string()),
          v.description('The unique identifier of the project'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        protectionBypass: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
          ),
        ),
        redirect: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Target destination domain for redirect when the alias is a redirect'),
          ),
        ),
        redirectStatusCode: v.optional(
          v.pipe(
            v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
            v.description('Status code to be used on redirect'),
          ),
        ),
        uid: v.pipe(v.string(), v.description('The unique identifier of the alias')),
        updatedAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The date when the alias was updated in milliseconds since the UNIX epoch',
            ),
            v.metadata({ examples: [1540095775941] }),
          ),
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
      v.object({
        teamId: v.optional(v.string()),
        method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The domain operation to perform. It can be either `add` or `transfer-in`.',
            ),
            v.metadata({ examples: ['transfer-in'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        domain: v.object({
          boughtAt: v.pipe(
            v.nullable(v.number()),
            v.description(
              'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
            ),
            v.metadata({ examples: [1613602938882] }),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description('Timestamp in milliseconds when the domain was created in the registry.'),
            v.metadata({ examples: [1613602938882] }),
          ),
          creator: v.pipe(
            v.object({
              customerId: v.optional(v.nullable(v.string())),
              email: v.string(),
              id: v.string(),
              isDomainReseller: v.optional(v.boolean()),
              username: v.string(),
            }),
            v.description(
              "An object containing information of the domain creator, including the user's id, username, and email.",
            ),
            v.metadata({
              examples: [
                {
                  email: 'demo@example.com',
                  id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                  username: 'vercel_user',
                },
              ],
            }),
          ),
          customNameservers: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
              ),
              v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
            ),
          ),
          expiresAt: v.pipe(
            v.nullable(v.number()),
            v.description(
              'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
            ),
            v.metadata({ examples: [1613602938882] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the domain.'),
            v.metadata({ examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'] }),
          ),
          intendedNameservers: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of the intended nameservers for the domain to point to Vercel DNS.',
            ),
            v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name.'),
            v.metadata({ examples: ['example.com'] }),
          ),
          nameservers: v.pipe(
            v.array(v.string()),
            v.description('A list of the current nameservers of the domain.'),
            v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
          ),
          orderedAt: v.optional(
            v.pipe(
              v.number(),
              v.description('Timestamp in milliseconds at which the domain was ordered.'),
              v.metadata({ examples: [1613602938882] }),
            ),
          ),
          renew: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Indicates whether the domain is set to automatically renew.'),
              v.metadata({ examples: [true] }),
            ),
          ),
          serviceType: v.pipe(
            v.picklist(['zeit.world', 'external', 'na']),
            v.description(
              'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
            ),
            v.metadata({ examples: ['zeit.world'] }),
          ),
          transferStartedAt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
              ),
              v.metadata({ examples: [1613602938882] }),
            ),
          ),
          transferredAt: v.optional(
            v.pipe(
              v.nullable(v.number()),
              v.description(
                'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
              ),
              v.metadata({ examples: [1613602938882] }),
            ),
          ),
          verified: v.pipe(
            v.boolean(),
            v.description('If the domain has the ownership verified.'),
            v.metadata({ examples: [true] }),
          ),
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
      v.object({
        teamId: v.optional(v.string()),
        expectedPrice: v.optional(
          v.pipe(
            v.number(),
            v.description('The price you expect to be charged for the purchase.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The domain name to purchase.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        renew: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the domain should be automatically renewed.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        domain: v.object({
          created: v.number(),
          ns: v.array(v.string()),
          pending: v.boolean(),
          uid: v.string(),
          verified: v.boolean(),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the domain for which the price needs to be checked.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['new', 'renewal']),
            v.description('In which status of the domain the price needs to be checked.'),
            v.metadata({ examples: ['new'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          period: v.pipe(
            v.number(),
            v.description('The number of years the domain could be held before paying again.'),
            v.metadata({ examples: [1] }),
          ),
          price: v.pipe(
            v.number(),
            v.description('The domain price in USD.'),
            v.metadata({ examples: [20] }),
          ),
        }),
        v.description('Successful response which returns the price of the domain and the period.'),
      ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the domain for which we would like to check the status.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({ available: v.boolean() })),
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
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.description('Maximum number of records to list from a request.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.description('Get records created after this JavaScript timestamp.'),
            v.metadata({ examples: [1609499532000] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.description('Get records created before this JavaScript timestamp.'),
            v.metadata({ examples: [1612264332000] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.string(),
        v.object({
          records: v.array(
            v.object({
              created: v.nullable(v.number()),
              createdAt: v.nullable(v.number()),
              creator: v.string(),
              id: v.string(),
              mxPriority: v.optional(v.number()),
              name: v.string(),
              priority: v.optional(v.number()),
              slug: v.string(),
              type: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
              updated: v.nullable(v.number()),
              updatedAt: v.nullable(v.number()),
              value: v.string(),
            }),
          ),
        }),
        v.pipe(
          v.object({
            pagination: PaginationSchema,
            records: v.array(
              v.object({
                created: v.nullable(v.number()),
                createdAt: v.nullable(v.number()),
                creator: v.string(),
                id: v.string(),
                mxPriority: v.optional(v.number()),
                name: v.string(),
                priority: v.optional(v.number()),
                slug: v.string(),
                type: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
                updated: v.nullable(v.number()),
                updatedAt: v.nullable(v.number()),
                value: v.string(),
              }),
            ),
          }),
          v.description('Successful response retrieving a list of paginated DNS records.'),
        ),
      ]),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of domains to list from a request.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created after this JavaScript timestamp.'),
            v.metadata({ examples: [1609499532000] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created before this JavaScript timestamp.'),
            v.metadata({ examples: [1612264332000] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        domains: v.array(
          v.object({
            boughtAt: v.pipe(
              v.nullable(v.number()),
              v.description(
                'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
              ),
              v.metadata({ examples: [1613602938882] }),
            ),
            createdAt: v.pipe(
              v.number(),
              v.description(
                'Timestamp in milliseconds when the domain was created in the registry.',
              ),
              v.metadata({ examples: [1613602938882] }),
            ),
            creator: v.pipe(
              v.object({
                customerId: v.optional(v.nullable(v.string())),
                email: v.string(),
                id: v.string(),
                isDomainReseller: v.optional(v.boolean()),
                username: v.string(),
              }),
              v.description(
                "An object containing information of the domain creator, including the user's id, username, and email.",
              ),
              v.metadata({
                examples: [
                  {
                    email: 'demo@example.com',
                    id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                    username: 'vercel_user',
                  },
                ],
              }),
            ),
            customNameservers: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                ),
                v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
              ),
            ),
            expiresAt: v.pipe(
              v.nullable(v.number()),
              v.description(
                'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
              ),
              v.metadata({ examples: [1613602938882] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the domain.'),
              v.metadata({ examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'] }),
            ),
            intendedNameservers: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of the intended nameservers for the domain to point to Vercel DNS.',
              ),
              v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The domain name.'),
              v.metadata({ examples: ['example.com'] }),
            ),
            nameservers: v.pipe(
              v.array(v.string()),
              v.description('A list of the current nameservers of the domain.'),
              v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
            ),
            orderedAt: v.optional(
              v.pipe(
                v.number(),
                v.description('Timestamp in milliseconds at which the domain was ordered.'),
                v.metadata({ examples: [1613602938882] }),
              ),
            ),
            renew: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Indicates whether the domain is set to automatically renew.'),
                v.metadata({ examples: [true] }),
              ),
            ),
            serviceType: v.pipe(
              v.picklist(['zeit.world', 'external', 'na']),
              v.description(
                'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
              ),
              v.metadata({ examples: ['zeit.world'] }),
            ),
            transferStartedAt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                ),
                v.metadata({ examples: [1613602938882] }),
              ),
            ),
            transferredAt: v.optional(
              v.pipe(
                v.nullable(v.number()),
                v.description(
                  'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                ),
                v.metadata({ examples: [1613602938882] }),
              ),
            ),
            verified: v.pipe(
              v.boolean(),
              v.description('If the domain has the ownership verified.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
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
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        domain: v.object({
          boughtAt: v.pipe(
            v.nullable(v.number()),
            v.description(
              'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
            ),
            v.metadata({ examples: [1613602938882] }),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description('Timestamp in milliseconds when the domain was created in the registry.'),
            v.metadata({ examples: [1613602938882] }),
          ),
          creator: v.pipe(
            v.object({
              customerId: v.optional(v.nullable(v.string())),
              email: v.string(),
              id: v.string(),
              isDomainReseller: v.optional(v.boolean()),
              username: v.string(),
            }),
            v.description(
              "An object containing information of the domain creator, including the user's id, username, and email.",
            ),
            v.metadata({
              examples: [
                {
                  email: 'demo@example.com',
                  id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                  username: 'vercel_user',
                },
              ],
            }),
          ),
          customNameservers: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
              ),
              v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
            ),
          ),
          expiresAt: v.pipe(
            v.nullable(v.number()),
            v.description(
              'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
            ),
            v.metadata({ examples: [1613602938882] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the domain.'),
            v.metadata({ examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'] }),
          ),
          intendedNameservers: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of the intended nameservers for the domain to point to Vercel DNS.',
            ),
            v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name.'),
            v.metadata({ examples: ['example.com'] }),
          ),
          nameservers: v.pipe(
            v.array(v.string()),
            v.description('A list of the current nameservers of the domain.'),
            v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
          ),
          orderedAt: v.optional(
            v.pipe(
              v.number(),
              v.description('Timestamp in milliseconds at which the domain was ordered.'),
              v.metadata({ examples: [1613602938882] }),
            ),
          ),
          renew: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Indicates whether the domain is set to automatically renew.'),
              v.metadata({ examples: [true] }),
            ),
          ),
          serviceType: v.pipe(
            v.picklist(['zeit.world', 'external', 'na']),
            v.description(
              'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
            ),
            v.metadata({ examples: ['zeit.world'] }),
          ),
          suffix: v.boolean(),
          transferStartedAt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
              ),
              v.metadata({ examples: [1613602938882] }),
            ),
          ),
          transferredAt: v.optional(
            v.pipe(
              v.nullable(v.number()),
              v.description(
                'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
              ),
              v.metadata({ examples: [1613602938882] }),
            ),
          ),
          verified: v.pipe(
            v.boolean(),
            v.description('If the domain has the ownership verified.'),
            v.metadata({ examples: [true] }),
          ),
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
      v.object({
        pagination: PaginationSchema,
        testingToken: AuthTokenSchema,
        tokens: v.array(AuthTokenSchema),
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
      v.object({
        tokenId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
          ),
          v.metadata({
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
        ),
      }),
    )
    .output(v.pipe(v.object({ token: AuthTokenSchema }), v.description('Successful response.'))),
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
      v.object({
        app: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the deployment.'),
            v.metadata({ examples: ['docs'] }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Gets the deployment created after this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of deployments to list from a request.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter deployments from the given `projectId`.'),
            v.metadata({ examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.picklist(['production', 'preview']),
            v.description('Filter deployments based on the environment.'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Gets the deployment created before this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter out deployments based on users who have created the deployment.'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get Deployments created after this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get Deployments created before this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
            ),
            v.metadata({ examples: ['BUILDING,READY'] }),
          ),
        ),
        rollbackCandidate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter deployments based on their rollback candidacy'),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        deployments: v.array(
          v.object({
            aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
            aliasError: v.optional(
              v.pipe(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
                v.description('An error object in case aliasing of the deployment failed.'),
              ),
            ),
            buildingAt: v.optional(
              v.pipe(
                v.number(),
                v.description('Timestamp of when the deployment started building at.'),
                v.metadata({ examples: [1609492210000] }),
              ),
            ),
            checksConclusion: v.optional(
              v.pipe(
                v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
                v.description('Conclusion for checks'),
              ),
            ),
            checksState: v.optional(
              v.pipe(
                v.picklist(['registered', 'running', 'completed']),
                v.description('State of all registered checks'),
              ),
            ),
            created: v.pipe(
              v.number(),
              v.description('Timestamp of when the deployment got created.'),
              v.metadata({ examples: [1609492210000] }),
            ),
            createdAt: v.optional(
              v.pipe(
                v.number(),
                v.description('Timestamp of when the deployment got created.'),
                v.metadata({ examples: [1609492210000] }),
              ),
            ),
            creator: v.pipe(
              v.object({
                email: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The email address of the user.'),
                    v.metadata({ examples: ['example@example.com'] }),
                  ),
                ),
                githubLogin: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The GitHub login of the user.'),
                    v.metadata({ examples: ['johndoe'] }),
                  ),
                ),
                gitlabLogin: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The GitLab login of the user.'),
                    v.metadata({ examples: ['johndoe'] }),
                  ),
                ),
                uid: v.pipe(
                  v.string(),
                  v.description('The unique identifier of the user.'),
                  v.metadata({ examples: ['eLrCnEgbKhsHyfbiNR7E8496'] }),
                ),
                username: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The username of the user.'),
                    v.metadata({ examples: ['johndoe'] }),
                  ),
                ),
              }),
              v.description('Metadata information of the user who created the deployment.'),
            ),
            inspectorUrl: v.pipe(
              v.nullable(v.string()),
              v.description('Vercel URL to inspect the deployment.'),
              v.metadata({
                examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
              }),
            ),
            isRollbackCandidate: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description('Deployment can be used for instant rollback'),
              ),
            ),
            meta: v.optional(
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.description("An object containing the deployment's metadata"),
                    v.metadata({ examples: [{ foo: 'bar' }] }),
                  ),
                ),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the deployment.'),
              v.metadata({ examples: ['docs'] }),
            ),
            ready: v.optional(
              v.pipe(
                v.number(),
                v.description('Timestamp of when the deployment got ready.'),
                v.metadata({ examples: [1609492210000] }),
              ),
            ),
            source: v.optional(
              v.pipe(
                v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
                v.description('The source of the deployment.'),
                v.metadata({ examples: ['cli'] }),
              ),
            ),
            state: v.optional(
              v.pipe(
                v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED']),
                v.description('In which state is the deployment.'),
                v.metadata({ examples: ['READY'] }),
              ),
            ),
            target: v.optional(
              v.pipe(
                v.nullable(v.picklist(['production', 'staging'])),
                v.description('On which environment has the deployment been deployed to.'),
                v.metadata({ examples: ['production'] }),
              ),
            ),
            type: v.pipe(
              v.literal('LAMBDAS'),
              v.description('The type of the deployment.'),
              v.metadata({ examples: ['LAMBDAS'] }),
            ),
            uid: v.pipe(
              v.string(),
              v.description('The unique identifier of the deployment.'),
              v.metadata({ examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('The URL of the deployment.'),
              v.metadata({ examples: ['docs-9jaeg38me.vercel.app'] }),
            ),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.description('The unique deployment identifier')),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.array(FileTreeSchema)),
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
      v.object({
        id: v.pipe(v.string(), v.description('The unique deployment identifier')),
        fileId: v.pipe(v.string(), v.description('The unique file identifier')),
        teamId: v.optional(v.string()),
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
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({ uid: v.string() })),
  getV6DomainsDomainConfig: oc
    .route({
      method: 'GET',
      path: '/v6/domains/{domain}/config',
      tags: ['domains'],
      summary: "Get a Domain's configuration",
      description: "Get a Domain's configuration.",
    })
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        acceptedChallenges: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['dns-01', 'http-01']),
                v.description('Which challenge types the domain can use for issuing certs.'),
              ),
            ),
            v.description('Which challenge types the domain can use for issuing certs.'),
          ),
        ),
        configuredBy: v.optional(
          v.pipe(
            v.nullable(v.picklist(['CNAME', 'A', 'http'])),
            v.description(
              "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
            ),
          ),
        ),
        misconfigured: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
          ),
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
      v.object({
        teamId: v.optional(v.string()),
        cns: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The common names the cert should be issued for'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        autoRenew: v.boolean(),
        cns: v.array(v.string()),
        createdAt: v.number(),
        expiresAt: v.number(),
        id: v.string(),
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
      v.object({
        teamId: v.optional(v.string()),
        ca: v.pipe(v.string(), v.description('The certificate authority')),
        cert: v.pipe(v.string(), v.description('The certificate')),
        key: v.pipe(v.string(), v.description('The certificate key')),
        skipValidation: v.optional(
          v.pipe(v.boolean(), v.description('Skip validation of the certificate')),
        ),
      }),
    )
    .output(
      v.object({
        autoRenew: v.boolean(),
        cns: v.array(v.string()),
        createdAt: v.number(),
        expiresAt: v.number(),
        id: v.string(),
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
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The cert id')),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        autoRenew: v.boolean(),
        cns: v.array(v.string()),
        createdAt: v.number(),
        expiresAt: v.number(),
        id: v.string(),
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
      v.object({
        id: v.pipe(v.string(), v.description('The cert id to remove')),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
  postV8Artifacts: oc
    .route({
      method: 'POST',
      path: '/v8/artifacts',
      tags: ['artifacts'],
      summary: 'Query information about an artifact',
      description: 'Query information about an array of artifacts.',
    })
    .input(
      v.object({
        teamId: v.optional(v.string()),
        hashes: v.pipe(v.array(v.string()), v.description('artifact hashes')),
      }),
    )
    .output(
      v.record(
        v.string(),
        v.nullable(
          v.union([
            v.object({ size: v.number(), tag: v.optional(v.string()), taskDurationMs: v.number() }),
            v.object({ message: v.string(), name: v.string(), stack: v.optional(v.string()) }),
          ]),
        ),
      ),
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
    .input(v.object({ teamId: v.optional(v.string()) })),
  getV8ArtifactsStatus: oc
    .route({
      method: 'GET',
      path: '/v8/artifacts/status',
      tags: ['artifacts'],
      summary: 'Get status of Remote Caching for this principal',
      description:
        'Check the status of Remote Caching for this principal. Returns a JSON-encoded status indicating if Remote Caching is enabled, disabled, or disabled due to usage limits.',
    })
    .input(v.object({ teamId: v.optional(v.string()) }))
    .output(v.object({ status: v.picklist(['disabled', 'enabled', 'over_limit', 'paused']) })),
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
    .input(
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description('An octet stream response that will be piped to the response stream.'),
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
    .input(
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        urls: v.pipe(
          v.array(v.string()),
          v.description('Array of URLs where the artifact was updated'),
          v.metadata({
            examples: [['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          }),
        ),
      }),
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
      v.object({
        from: v.optional(
          v.pipe(
            v.string(),
            v.description('Query only projects updated after the given timestamp'),
          ),
        ),
        gitForkProtection: v.optional(
          v.pipe(
            v.picklist(['1', '0']),
            v.description(
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(v.string(), v.description('Limit the number of projects returned')),
        ),
        search: v.optional(v.pipe(v.string(), v.description('Search projects by the name field'))),
        repo: v.optional(
          v.pipe(v.string(), v.description('Filter results by repo. Also used for project count')),
        ),
        repoId: v.optional(v.pipe(v.string(), v.description('Filter results by Repository ID.'))),
        repoUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter results by Repository URL.'),
            v.metadata({ examples: ['https://github.com/vercel/next.js'] }),
          ),
        ),
        excludeRepos: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter results by excluding those projects that belong to a repo'),
          ),
        ),
        edgeConfigId: v.optional(
          v.pipe(v.string(), v.description('Filter results by connected Edge Config ID')),
        ),
        edgeConfigTokenId: v.optional(
          v.pipe(v.string(), v.description('Filter results by connected Edge Config Token ID')),
        ),
        connectConfigurationId: v.optional(
          v.pipe(v.string(), v.description('Filter results by linked Connect configuration ID')),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        pagination: PaginationSchema,
        projects: v.array(
          v.object({
            accountId: v.string(),
            analytics: v.optional(
              v.object({
                canceledAt: v.nullable(v.number()),
                disabledAt: v.number(),
                enabledAt: v.number(),
                id: v.string(),
                paidAt: v.optional(v.number()),
                sampleRatePercent: v.optional(v.nullable(v.number())),
                spendLimitInDollars: v.optional(v.nullable(v.number())),
              }),
            ),
            autoExposeSystemEnvs: v.optional(v.boolean()),
            buildCommand: v.optional(v.nullable(v.string())),
            commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
            connectConfigurationId: v.optional(v.nullable(v.string())),
            createdAt: v.optional(v.number()),
            devCommand: v.optional(v.nullable(v.string())),
            directoryListing: v.boolean(),
            enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
            env: v.optional(
              v.array(
                v.object({
                  configurationId: v.optional(v.nullable(v.string())),
                  createdAt: v.optional(v.number()),
                  createdBy: v.optional(v.nullable(v.string())),
                  decrypted: v.optional(
                    v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                  ),
                  edgeConfigId: v.optional(v.nullable(v.string())),
                  edgeConfigTokenId: v.optional(v.nullable(v.string())),
                  gitBranch: v.optional(v.string()),
                  id: v.optional(v.string()),
                  key: v.string(),
                  target: v.optional(
                    v.union([
                      v.array(
                        v.picklist([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ),
                      v.picklist([
                        'production',
                        'preview',
                        'development',
                        'preview',
                        'development',
                      ]),
                    ]),
                  ),
                  type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                  updatedAt: v.optional(v.number()),
                  updatedBy: v.optional(v.nullable(v.string())),
                  value: v.string(),
                }),
              ),
            ),
            framework: v.optional(
              v.nullable(
                v.picklist([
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
                ]),
              ),
            ),
            gitForkProtection: v.optional(v.boolean()),
            hasFloatingAliases: v.optional(v.boolean()),
            id: v.string(),
            installCommand: v.optional(v.nullable(v.string())),
            lastRollbackTarget: v.optional(
              v.nullable(
                v.object({
                  fromDeploymentId: v.string(),
                  jobStatus: v.picklist([
                    'succeeded',
                    'failed',
                    'skipped',
                    'pending',
                    'in-progress',
                  ]),
                  requestedAt: v.number(),
                  toDeploymentId: v.string(),
                }),
              ),
            ),
            latestDeployments: v.optional(
              v.array(
                v.object({
                  alias: v.optional(v.array(v.string())),
                  aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
                  aliasError: v.optional(
                    v.nullable(v.object({ code: v.string(), message: v.string() })),
                  ),
                  aliasFinal: v.optional(v.nullable(v.string())),
                  automaticAliases: v.optional(v.array(v.string())),
                  buildingAt: v.optional(v.number()),
                  builds: v.optional(
                    v.array(
                      v.object({
                        dest: v.optional(v.string()),
                        src: v.optional(v.string()),
                        use: v.string(),
                      }),
                    ),
                  ),
                  checksConclusion: v.optional(
                    v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
                  ),
                  checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
                  createdAt: v.number(),
                  createdIn: v.string(),
                  creator: v.nullable(
                    v.object({
                      email: v.string(),
                      githubLogin: v.optional(v.string()),
                      gitlabLogin: v.optional(v.string()),
                      uid: v.string(),
                      username: v.string(),
                    }),
                  ),
                  deploymentHostname: v.string(),
                  forced: v.optional(v.boolean()),
                  id: v.string(),
                  meta: v.optional(
                    v.pipe(
                      v.record(v.string(), v.string()),
                      v.description('Construct a type with a set of properties K of type T'),
                    ),
                  ),
                  monorepoManager: v.optional(v.nullable(v.string())),
                  name: v.string(),
                  plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
                  previewCommentsEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether or not preview comments are enabled for the deployment',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                  private: v.boolean(),
                  readyAt: v.optional(v.number()),
                  readyState: v.picklist([
                    'BUILDING',
                    'ERROR',
                    'INITIALIZING',
                    'QUEUED',
                    'READY',
                    'CANCELED',
                  ]),
                  requestedAt: v.optional(v.number()),
                  target: v.optional(v.nullable(v.string())),
                  teamId: v.optional(v.nullable(v.string())),
                  type: v.literal('LAMBDAS'),
                  url: v.string(),
                  userId: v.string(),
                  withCache: v.optional(v.boolean()),
                }),
              ),
            ),
            link: v.optional(
              v.union([
                v.object({
                  createdAt: v.optional(v.number()),
                  deployHooks: v.array(
                    v.object({
                      createdAt: v.optional(v.number()),
                      id: v.string(),
                      name: v.string(),
                      ref: v.string(),
                      url: v.string(),
                    }),
                  ),
                  gitCredentialId: v.optional(v.string()),
                  org: v.optional(v.string()),
                  productionBranch: v.optional(v.string()),
                  repo: v.optional(v.string()),
                  repoId: v.optional(v.number()),
                  sourceless: v.optional(v.boolean()),
                  type: v.optional(v.literal('github')),
                  updatedAt: v.optional(v.number()),
                }),
                v.object({
                  createdAt: v.optional(v.number()),
                  deployHooks: v.array(
                    v.object({
                      createdAt: v.optional(v.number()),
                      id: v.string(),
                      name: v.string(),
                      ref: v.string(),
                      url: v.string(),
                    }),
                  ),
                  gitCredentialId: v.optional(v.string()),
                  productionBranch: v.optional(v.string()),
                  projectId: v.optional(v.string()),
                  projectName: v.optional(v.string()),
                  projectNameWithNamespace: v.optional(v.string()),
                  projectNamespace: v.optional(v.string()),
                  projectUrl: v.optional(v.string()),
                  sourceless: v.optional(v.boolean()),
                  type: v.optional(v.literal('gitlab')),
                  updatedAt: v.optional(v.number()),
                }),
                v.object({
                  createdAt: v.optional(v.number()),
                  deployHooks: v.array(
                    v.object({
                      createdAt: v.optional(v.number()),
                      id: v.string(),
                      name: v.string(),
                      ref: v.string(),
                      url: v.string(),
                    }),
                  ),
                  gitCredentialId: v.optional(v.string()),
                  name: v.optional(v.string()),
                  owner: v.optional(v.string()),
                  productionBranch: v.optional(v.string()),
                  slug: v.optional(v.string()),
                  sourceless: v.optional(v.boolean()),
                  type: v.optional(v.literal('bitbucket')),
                  updatedAt: v.optional(v.number()),
                  uuid: v.optional(v.string()),
                  workspaceUuid: v.optional(v.string()),
                }),
              ]),
            ),
            live: v.optional(v.boolean()),
            name: v.string(),
            nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
            outputDirectory: v.optional(v.nullable(v.string())),
            passwordProtection: v.optional(
              v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
            ),
            permissions: v.optional(
              v.partial(
                v.object({
                  Monitoring: v.array(ACLActionSchema),
                  aliasGlobal: v.array(ACLActionSchema),
                  aliasProject: v.array(ACLActionSchema),
                  aliasProtectionBypass: v.array(ACLActionSchema),
                  analytics: v.array(ACLActionSchema),
                  analyticsSampling: v.array(ACLActionSchema),
                  analyticsUsage: v.array(ACLActionSchema),
                  auditLog: v.array(ACLActionSchema),
                  awsBillingIntegration: v.array(ACLActionSchema),
                  billingAddress: v.array(ACLActionSchema),
                  billingInformation: v.array(ACLActionSchema),
                  billingInvoice: v.array(ACLActionSchema),
                  billingInvoiceEmailRecipient: v.array(ACLActionSchema),
                  billingInvoiceLanguage: v.array(ACLActionSchema),
                  billingPlan: v.array(ACLActionSchema),
                  billingPurchaseOrder: v.array(ACLActionSchema),
                  billingTaxId: v.array(ACLActionSchema),
                  cacheArtifact: v.array(ACLActionSchema),
                  cacheArtifactUsageEvent: v.array(ACLActionSchema),
                  concurrentBuilds: v.array(ACLActionSchema),
                  connect: v.array(ACLActionSchema),
                  connectConfiguration: v.array(ACLActionSchema),
                  connectConfigurationLink: v.array(ACLActionSchema),
                  deployment: v.array(ACLActionSchema),
                  deploymentCheck: v.array(ACLActionSchema),
                  deploymentCheckPreview: v.array(ACLActionSchema),
                  deploymentPreview: v.array(ACLActionSchema),
                  deploymentPrivate: v.array(ACLActionSchema),
                  deploymentProductionGit: v.array(ACLActionSchema),
                  deploymentRollback: v.array(ACLActionSchema),
                  domain: v.array(ACLActionSchema),
                  domainAcceptDelegation: v.array(ACLActionSchema),
                  domainAuthCodes: v.array(ACLActionSchema),
                  domainCertificate: v.array(ACLActionSchema),
                  domainCheckConfig: v.array(ACLActionSchema),
                  domainMove: v.array(ACLActionSchema),
                  domainPurchase: v.array(ACLActionSchema),
                  domainRecord: v.array(ACLActionSchema),
                  domainTransferIn: v.array(ACLActionSchema),
                  edgeConfig: v.array(ACLActionSchema),
                  edgeConfigItem: v.array(ACLActionSchema),
                  edgeConfigToken: v.array(ACLActionSchema),
                  endpointVerification: v.array(ACLActionSchema),
                  event: v.array(ACLActionSchema),
                  fileUpload: v.array(ACLActionSchema),
                  gitRepository: v.array(ACLActionSchema),
                  integration: v.array(ACLActionSchema),
                  integrationConfiguration: v.array(ACLActionSchema),
                  integrationConfigurationProjects: v.array(ACLActionSchema),
                  integrationConfigurationTransfer: v.array(ACLActionSchema),
                  integrationVercelConfigurationOverride: v.array(ACLActionSchema),
                  job: v.array(ACLActionSchema),
                  logDrain: v.array(ACLActionSchema),
                  monitoringChart: v.array(ACLActionSchema),
                  monitoringQuery: v.array(ACLActionSchema),
                  notificationDomainConfiguration: v.array(ACLActionSchema),
                  notificationDomainExpire: v.array(ACLActionSchema),
                  notificationDomainMoved: v.array(ACLActionSchema),
                  notificationDomainPurchase: v.array(ACLActionSchema),
                  notificationDomainRenewal: v.array(ACLActionSchema),
                  notificationDomainTransfer: v.array(ACLActionSchema),
                  notificationDomainUnverified: v.array(ACLActionSchema),
                  notificationPaymentFailed: v.array(ACLActionSchema),
                  notificationSpendCap: v.array(ACLActionSchema),
                  notificationUsageAlert: v.array(ACLActionSchema),
                  openTelemetryEndpoint: v.array(ACLActionSchema),
                  passwordProtection: v.array(ACLActionSchema),
                  paymentMethod: v.array(ACLActionSchema),
                  permissions: v.array(ACLActionSchema),
                  previewDeploymentSuffix: v.array(ACLActionSchema),
                  proTrialOnboarding: v.array(ACLActionSchema),
                  project: v.array(ACLActionSchema),
                  projectDeploymentHook: v.array(ACLActionSchema),
                  projectDomain: v.array(ACLActionSchema),
                  projectDomainMove: v.array(ACLActionSchema),
                  projectEnvVars: v.array(ACLActionSchema),
                  projectEnvVarsProduction: v.array(ACLActionSchema),
                  projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
                  projectIntegrationConfiguration: v.array(ACLActionSchema),
                  projectLink: v.array(ACLActionSchema),
                  projectMember: v.array(ACLActionSchema),
                  projectProductionBranch: v.array(ACLActionSchema),
                  projectProtectionBypass: v.array(ACLActionSchema),
                  projectTransfer: v.array(ACLActionSchema),
                  rateLimit: v.array(ACLActionSchema),
                  redis: v.array(ACLActionSchema),
                  remoteCaching: v.array(ACLActionSchema),
                  samlConfig: v.array(ACLActionSchema),
                  secret: v.array(ACLActionSchema),
                  sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
                  sharedEnvVars: v.array(ACLActionSchema),
                  sharedEnvVarsProduction: v.array(ACLActionSchema),
                  spendCapConfiguration: v.array(ACLActionSchema),
                  spendCapState: v.array(ACLActionSchema),
                  supportCase: v.array(ACLActionSchema),
                  supportCaseComment: v.array(ACLActionSchema),
                  team: v.array(ACLActionSchema),
                  teamAccessRequest: v.array(ACLActionSchema),
                  teamFellowMembership: v.array(ACLActionSchema),
                  teamInvite: v.array(ACLActionSchema),
                  teamInviteCode: v.array(ACLActionSchema),
                  teamJoin: v.array(ACLActionSchema),
                  teamOwnMembership: v.array(ACLActionSchema),
                  teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
                  token: v.array(ACLActionSchema),
                  usage: v.array(ACLActionSchema),
                  user: v.array(ACLActionSchema),
                  userConnection: v.array(ACLActionSchema),
                  webAnalytics: v.array(ACLActionSchema),
                  webhook: v.array(ACLActionSchema),
                  'webhook-event': v.array(ACLActionSchema),
                }),
              ),
            ),
            protectionBypass: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Construct a type with a set of properties K of type T'),
              ),
            ),
            publicSource: v.optional(v.nullable(v.boolean())),
            rootDirectory: v.optional(v.nullable(v.string())),
            serverlessFunctionRegion: v.optional(v.nullable(v.string())),
            skipGitConnectDuringLink: v.optional(v.boolean()),
            sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
            ssoProtection: v.optional(
              v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
            ),
            targets: v.optional(
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.description("An object containing the deployment's metadata"),
                    v.metadata({ examples: [{ foo: 'bar' }] }),
                  ),
                ),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            transferCompletedAt: v.optional(v.number()),
            transferStartedAt: v.optional(v.number()),
            transferToAccountId: v.optional(v.string()),
            transferredFromAccountId: v.optional(v.string()),
            updatedAt: v.optional(v.number()),
          }),
        ),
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
      v.object({
        teamId: v.optional(v.string()),
        buildCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The build command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        commandForIgnoringBuildStep: v.optional(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        ),
        devCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The dev command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        environmentVariables: v.optional(
          v.pipe(
            v.array(
              v.object({
                gitBranch: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(250)),
                    v.description('The git branch of the environment variable'),
                    v.metadata({ examples: ['feature-1'] }),
                  ),
                ),
                key: v.pipe(v.string(), v.description('Name of the ENV variable')),
                target: v.pipe(
                  v.union([
                    v.picklist([
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                    ]),
                    v.array(
                      v.picklist([
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                      ]),
                    ),
                  ]),
                  v.description(
                    'Deployment Target or Targets in which the ENV variable will be used',
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.picklist(['system', 'secret', 'encrypted', 'plain']),
                    v.description('Type of the ENV variable'),
                  ),
                ),
                value: v.pipe(v.string(), v.description('Value for the ENV variable')),
              }),
            ),
            v.description('Collection of ENV Variables the Project will use'),
          ),
        ),
        framework: v.optional(
          v.pipe(
            v.union([
              v.null(),
              v.literal('blitzjs'),
              v.literal('nextjs'),
              v.literal('gatsby'),
              v.literal('remix'),
              v.literal('astro'),
              v.literal('hexo'),
              v.literal('eleventy'),
              v.literal('docusaurus-2'),
              v.literal('docusaurus'),
              v.literal('preact'),
              v.literal('solidstart'),
              v.literal('dojo'),
              v.literal('ember'),
              v.literal('vue'),
              v.literal('scully'),
              v.literal('ionic-angular'),
              v.literal('angular'),
              v.literal('polymer'),
              v.literal('svelte'),
              v.literal('sveltekit'),
              v.literal('sveltekit-1'),
              v.literal('ionic-react'),
              v.literal('create-react-app'),
              v.literal('gridsome'),
              v.literal('umijs'),
              v.literal('sapper'),
              v.literal('saber'),
              v.literal('stencil'),
              v.literal('nuxtjs'),
              v.literal('redwoodjs'),
              v.literal('hugo'),
              v.literal('jekyll'),
              v.literal('brunch'),
              v.literal('middleman'),
              v.literal('zola'),
              v.literal('hydrogen'),
              v.literal('vite'),
              v.literal('vitepress'),
              v.literal('vuepress'),
              v.literal('parcel'),
              v.literal('sanity'),
            ]),
            v.description(
              'The framework that is being used for this project. When `null` is used no framework is selected',
            ),
          ),
        ),
        gitRepository: v.optional(
          v.pipe(
            v.object({
              repo: v.pipe(
                v.string(),
                v.description('The name of the git repository. For example: \\"vercel/next.js\\"'),
              ),
              type: v.pipe(
                v.picklist(['github', 'gitlab', 'bitbucket']),
                v.description('The Git Provider of the repository'),
              ),
            }),
            v.description(
              'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
            ),
          ),
        ),
        installCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
          v.description('The desired name for the project'),
          v.metadata({ examples: ['a-project-name'] }),
        ),
        outputDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        publicSource: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
            ),
          ),
        ),
        rootDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
            ),
          ),
        ),
        serverlessFunctionRegion: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
            v.description('The region to deploy Serverless Functions in this project'),
          ),
        ),
        skipGitConnectDuringLink: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        accountId: v.string(),
        analytics: v.optional(
          v.object({
            canceledAt: v.nullable(v.number()),
            disabledAt: v.number(),
            enabledAt: v.number(),
            id: v.string(),
            paidAt: v.optional(v.number()),
            sampleRatePercent: v.optional(v.nullable(v.number())),
            spendLimitInDollars: v.optional(v.nullable(v.number())),
          }),
        ),
        autoExposeSystemEnvs: v.optional(v.boolean()),
        buildCommand: v.optional(v.nullable(v.string())),
        commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
        connectConfigurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        devCommand: v.optional(v.nullable(v.string())),
        directoryListing: v.boolean(),
        enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
        env: v.optional(
          v.array(
            v.object({
              configurationId: v.optional(v.nullable(v.string())),
              createdAt: v.optional(v.number()),
              createdBy: v.optional(v.nullable(v.string())),
              decrypted: v.optional(
                v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
              ),
              edgeConfigId: v.optional(v.nullable(v.string())),
              edgeConfigTokenId: v.optional(v.nullable(v.string())),
              gitBranch: v.optional(v.string()),
              id: v.optional(v.string()),
              key: v.string(),
              target: v.optional(
                v.union([
                  v.array(
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ]),
              ),
              type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: v.optional(v.number()),
              updatedBy: v.optional(v.nullable(v.string())),
              value: v.string(),
            }),
          ),
        ),
        framework: v.optional(
          v.nullable(
            v.picklist([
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
            ]),
          ),
        ),
        gitForkProtection: v.optional(v.boolean()),
        hasFloatingAliases: v.optional(v.boolean()),
        id: v.string(),
        installCommand: v.optional(v.nullable(v.string())),
        lastRollbackTarget: v.optional(
          v.nullable(
            v.object({
              fromDeploymentId: v.string(),
              jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
              requestedAt: v.number(),
              toDeploymentId: v.string(),
            }),
          ),
        ),
        latestDeployments: v.optional(
          v.array(
            v.object({
              alias: v.optional(v.array(v.string())),
              aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
              aliasError: v.optional(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
              ),
              aliasFinal: v.optional(v.nullable(v.string())),
              automaticAliases: v.optional(v.array(v.string())),
              buildingAt: v.optional(v.number()),
              builds: v.optional(
                v.array(
                  v.object({
                    dest: v.optional(v.string()),
                    src: v.optional(v.string()),
                    use: v.string(),
                  }),
                ),
              ),
              checksConclusion: v.optional(
                v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
              ),
              checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
              createdAt: v.number(),
              createdIn: v.string(),
              creator: v.nullable(
                v.object({
                  email: v.string(),
                  githubLogin: v.optional(v.string()),
                  gitlabLogin: v.optional(v.string()),
                  uid: v.string(),
                  username: v.string(),
                }),
              ),
              deploymentHostname: v.string(),
              forced: v.optional(v.boolean()),
              id: v.string(),
              meta: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Construct a type with a set of properties K of type T'),
                ),
              ),
              monorepoManager: v.optional(v.nullable(v.string())),
              name: v.string(),
              plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
              previewCommentsEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Whether or not preview comments are enabled for the deployment'),
                  v.metadata({ examples: [false] }),
                ),
              ),
              private: v.boolean(),
              readyAt: v.optional(v.number()),
              readyState: v.picklist([
                'BUILDING',
                'ERROR',
                'INITIALIZING',
                'QUEUED',
                'READY',
                'CANCELED',
              ]),
              requestedAt: v.optional(v.number()),
              target: v.optional(v.nullable(v.string())),
              teamId: v.optional(v.nullable(v.string())),
              type: v.literal('LAMBDAS'),
              url: v.string(),
              userId: v.string(),
              withCache: v.optional(v.boolean()),
            }),
          ),
        ),
        link: v.optional(
          v.union([
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              org: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              repo: v.optional(v.string()),
              repoId: v.optional(v.number()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('github')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              projectId: v.optional(v.string()),
              projectName: v.optional(v.string()),
              projectNameWithNamespace: v.optional(v.string()),
              projectNamespace: v.optional(v.string()),
              projectUrl: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('gitlab')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              name: v.optional(v.string()),
              owner: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              slug: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('bitbucket')),
              updatedAt: v.optional(v.number()),
              uuid: v.optional(v.string()),
              workspaceUuid: v.optional(v.string()),
            }),
          ]),
        ),
        live: v.optional(v.boolean()),
        name: v.string(),
        nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
        outputDirectory: v.optional(v.nullable(v.string())),
        passwordProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
        ),
        permissions: v.optional(
          v.partial(
            v.object({
              Monitoring: v.array(ACLActionSchema),
              aliasGlobal: v.array(ACLActionSchema),
              aliasProject: v.array(ACLActionSchema),
              aliasProtectionBypass: v.array(ACLActionSchema),
              analytics: v.array(ACLActionSchema),
              analyticsSampling: v.array(ACLActionSchema),
              analyticsUsage: v.array(ACLActionSchema),
              auditLog: v.array(ACLActionSchema),
              awsBillingIntegration: v.array(ACLActionSchema),
              billingAddress: v.array(ACLActionSchema),
              billingInformation: v.array(ACLActionSchema),
              billingInvoice: v.array(ACLActionSchema),
              billingInvoiceEmailRecipient: v.array(ACLActionSchema),
              billingInvoiceLanguage: v.array(ACLActionSchema),
              billingPlan: v.array(ACLActionSchema),
              billingPurchaseOrder: v.array(ACLActionSchema),
              billingTaxId: v.array(ACLActionSchema),
              cacheArtifact: v.array(ACLActionSchema),
              cacheArtifactUsageEvent: v.array(ACLActionSchema),
              concurrentBuilds: v.array(ACLActionSchema),
              connect: v.array(ACLActionSchema),
              connectConfiguration: v.array(ACLActionSchema),
              connectConfigurationLink: v.array(ACLActionSchema),
              deployment: v.array(ACLActionSchema),
              deploymentCheck: v.array(ACLActionSchema),
              deploymentCheckPreview: v.array(ACLActionSchema),
              deploymentPreview: v.array(ACLActionSchema),
              deploymentPrivate: v.array(ACLActionSchema),
              deploymentProductionGit: v.array(ACLActionSchema),
              deploymentRollback: v.array(ACLActionSchema),
              domain: v.array(ACLActionSchema),
              domainAcceptDelegation: v.array(ACLActionSchema),
              domainAuthCodes: v.array(ACLActionSchema),
              domainCertificate: v.array(ACLActionSchema),
              domainCheckConfig: v.array(ACLActionSchema),
              domainMove: v.array(ACLActionSchema),
              domainPurchase: v.array(ACLActionSchema),
              domainRecord: v.array(ACLActionSchema),
              domainTransferIn: v.array(ACLActionSchema),
              edgeConfig: v.array(ACLActionSchema),
              edgeConfigItem: v.array(ACLActionSchema),
              edgeConfigToken: v.array(ACLActionSchema),
              endpointVerification: v.array(ACLActionSchema),
              event: v.array(ACLActionSchema),
              fileUpload: v.array(ACLActionSchema),
              gitRepository: v.array(ACLActionSchema),
              integration: v.array(ACLActionSchema),
              integrationConfiguration: v.array(ACLActionSchema),
              integrationConfigurationProjects: v.array(ACLActionSchema),
              integrationConfigurationTransfer: v.array(ACLActionSchema),
              integrationVercelConfigurationOverride: v.array(ACLActionSchema),
              job: v.array(ACLActionSchema),
              logDrain: v.array(ACLActionSchema),
              monitoringChart: v.array(ACLActionSchema),
              monitoringQuery: v.array(ACLActionSchema),
              notificationDomainConfiguration: v.array(ACLActionSchema),
              notificationDomainExpire: v.array(ACLActionSchema),
              notificationDomainMoved: v.array(ACLActionSchema),
              notificationDomainPurchase: v.array(ACLActionSchema),
              notificationDomainRenewal: v.array(ACLActionSchema),
              notificationDomainTransfer: v.array(ACLActionSchema),
              notificationDomainUnverified: v.array(ACLActionSchema),
              notificationPaymentFailed: v.array(ACLActionSchema),
              notificationSpendCap: v.array(ACLActionSchema),
              notificationUsageAlert: v.array(ACLActionSchema),
              openTelemetryEndpoint: v.array(ACLActionSchema),
              passwordProtection: v.array(ACLActionSchema),
              paymentMethod: v.array(ACLActionSchema),
              permissions: v.array(ACLActionSchema),
              previewDeploymentSuffix: v.array(ACLActionSchema),
              proTrialOnboarding: v.array(ACLActionSchema),
              project: v.array(ACLActionSchema),
              projectDeploymentHook: v.array(ACLActionSchema),
              projectDomain: v.array(ACLActionSchema),
              projectDomainMove: v.array(ACLActionSchema),
              projectEnvVars: v.array(ACLActionSchema),
              projectEnvVarsProduction: v.array(ACLActionSchema),
              projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
              projectIntegrationConfiguration: v.array(ACLActionSchema),
              projectLink: v.array(ACLActionSchema),
              projectMember: v.array(ACLActionSchema),
              projectProductionBranch: v.array(ACLActionSchema),
              projectProtectionBypass: v.array(ACLActionSchema),
              projectTransfer: v.array(ACLActionSchema),
              rateLimit: v.array(ACLActionSchema),
              redis: v.array(ACLActionSchema),
              remoteCaching: v.array(ACLActionSchema),
              samlConfig: v.array(ACLActionSchema),
              secret: v.array(ACLActionSchema),
              sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
              sharedEnvVars: v.array(ACLActionSchema),
              sharedEnvVarsProduction: v.array(ACLActionSchema),
              spendCapConfiguration: v.array(ACLActionSchema),
              spendCapState: v.array(ACLActionSchema),
              supportCase: v.array(ACLActionSchema),
              supportCaseComment: v.array(ACLActionSchema),
              team: v.array(ACLActionSchema),
              teamAccessRequest: v.array(ACLActionSchema),
              teamFellowMembership: v.array(ACLActionSchema),
              teamInvite: v.array(ACLActionSchema),
              teamInviteCode: v.array(ACLActionSchema),
              teamJoin: v.array(ACLActionSchema),
              teamOwnMembership: v.array(ACLActionSchema),
              teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
              token: v.array(ACLActionSchema),
              usage: v.array(ACLActionSchema),
              user: v.array(ACLActionSchema),
              userConnection: v.array(ACLActionSchema),
              webAnalytics: v.array(ACLActionSchema),
              webhook: v.array(ACLActionSchema),
              'webhook-event': v.array(ACLActionSchema),
            }),
          ),
        ),
        protectionBypass: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
          ),
        ),
        publicSource: v.optional(v.nullable(v.boolean())),
        rootDirectory: v.optional(v.nullable(v.string())),
        serverlessFunctionRegion: v.optional(v.nullable(v.string())),
        skipGitConnectDuringLink: v.optional(v.boolean()),
        sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
        ssoProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
        ),
        targets: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        transferCompletedAt: v.optional(v.number()),
        transferStartedAt: v.optional(v.number()),
        transferToAccountId: v.optional(v.string()),
        transferredFromAccountId: v.optional(v.string()),
        updatedAt: v.optional(v.number()),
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
      v.object({
        idOrName: v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ]),
          v.description('The unique project identifier or the project name'),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        accountId: v.string(),
        analytics: v.optional(
          v.object({
            canceledAt: v.nullable(v.number()),
            disabledAt: v.number(),
            enabledAt: v.number(),
            id: v.string(),
            paidAt: v.optional(v.number()),
            sampleRatePercent: v.optional(v.nullable(v.number())),
            spendLimitInDollars: v.optional(v.nullable(v.number())),
          }),
        ),
        autoExposeSystemEnvs: v.optional(v.boolean()),
        buildCommand: v.optional(v.nullable(v.string())),
        commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
        connectConfigurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        devCommand: v.optional(v.nullable(v.string())),
        directoryListing: v.boolean(),
        enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
        env: v.optional(
          v.array(
            v.object({
              configurationId: v.optional(v.nullable(v.string())),
              createdAt: v.optional(v.number()),
              createdBy: v.optional(v.nullable(v.string())),
              decrypted: v.optional(
                v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
              ),
              edgeConfigId: v.optional(v.nullable(v.string())),
              edgeConfigTokenId: v.optional(v.nullable(v.string())),
              gitBranch: v.optional(v.string()),
              id: v.optional(v.string()),
              key: v.string(),
              target: v.optional(
                v.union([
                  v.array(
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ]),
              ),
              type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: v.optional(v.number()),
              updatedBy: v.optional(v.nullable(v.string())),
              value: v.string(),
            }),
          ),
        ),
        framework: v.optional(
          v.nullable(
            v.picklist([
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
            ]),
          ),
        ),
        gitForkProtection: v.optional(v.boolean()),
        hasFloatingAliases: v.optional(v.boolean()),
        id: v.string(),
        installCommand: v.optional(v.nullable(v.string())),
        lastRollbackTarget: v.optional(
          v.nullable(
            v.object({
              fromDeploymentId: v.string(),
              jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
              requestedAt: v.number(),
              toDeploymentId: v.string(),
            }),
          ),
        ),
        latestDeployments: v.optional(
          v.array(
            v.object({
              alias: v.optional(v.array(v.string())),
              aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
              aliasError: v.optional(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
              ),
              aliasFinal: v.optional(v.nullable(v.string())),
              automaticAliases: v.optional(v.array(v.string())),
              buildingAt: v.optional(v.number()),
              builds: v.optional(
                v.array(
                  v.object({
                    dest: v.optional(v.string()),
                    src: v.optional(v.string()),
                    use: v.string(),
                  }),
                ),
              ),
              checksConclusion: v.optional(
                v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
              ),
              checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
              createdAt: v.number(),
              createdIn: v.string(),
              creator: v.nullable(
                v.object({
                  email: v.string(),
                  githubLogin: v.optional(v.string()),
                  gitlabLogin: v.optional(v.string()),
                  uid: v.string(),
                  username: v.string(),
                }),
              ),
              deploymentHostname: v.string(),
              forced: v.optional(v.boolean()),
              id: v.string(),
              meta: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Construct a type with a set of properties K of type T'),
                ),
              ),
              monorepoManager: v.optional(v.nullable(v.string())),
              name: v.string(),
              plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
              previewCommentsEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Whether or not preview comments are enabled for the deployment'),
                  v.metadata({ examples: [false] }),
                ),
              ),
              private: v.boolean(),
              readyAt: v.optional(v.number()),
              readyState: v.picklist([
                'BUILDING',
                'ERROR',
                'INITIALIZING',
                'QUEUED',
                'READY',
                'CANCELED',
              ]),
              requestedAt: v.optional(v.number()),
              target: v.optional(v.nullable(v.string())),
              teamId: v.optional(v.nullable(v.string())),
              type: v.literal('LAMBDAS'),
              url: v.string(),
              userId: v.string(),
              withCache: v.optional(v.boolean()),
            }),
          ),
        ),
        link: v.optional(
          v.union([
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              org: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              repo: v.optional(v.string()),
              repoId: v.optional(v.number()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('github')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              projectId: v.optional(v.string()),
              projectName: v.optional(v.string()),
              projectNameWithNamespace: v.optional(v.string()),
              projectNamespace: v.optional(v.string()),
              projectUrl: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('gitlab')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              name: v.optional(v.string()),
              owner: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              slug: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('bitbucket')),
              updatedAt: v.optional(v.number()),
              uuid: v.optional(v.string()),
              workspaceUuid: v.optional(v.string()),
            }),
          ]),
        ),
        live: v.optional(v.boolean()),
        name: v.string(),
        nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
        outputDirectory: v.optional(v.nullable(v.string())),
        passwordProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
        ),
        permissions: v.optional(
          v.partial(
            v.object({
              Monitoring: v.array(ACLActionSchema),
              aliasGlobal: v.array(ACLActionSchema),
              aliasProject: v.array(ACLActionSchema),
              aliasProtectionBypass: v.array(ACLActionSchema),
              analytics: v.array(ACLActionSchema),
              analyticsSampling: v.array(ACLActionSchema),
              analyticsUsage: v.array(ACLActionSchema),
              auditLog: v.array(ACLActionSchema),
              awsBillingIntegration: v.array(ACLActionSchema),
              billingAddress: v.array(ACLActionSchema),
              billingInformation: v.array(ACLActionSchema),
              billingInvoice: v.array(ACLActionSchema),
              billingInvoiceEmailRecipient: v.array(ACLActionSchema),
              billingInvoiceLanguage: v.array(ACLActionSchema),
              billingPlan: v.array(ACLActionSchema),
              billingPurchaseOrder: v.array(ACLActionSchema),
              billingTaxId: v.array(ACLActionSchema),
              cacheArtifact: v.array(ACLActionSchema),
              cacheArtifactUsageEvent: v.array(ACLActionSchema),
              concurrentBuilds: v.array(ACLActionSchema),
              connect: v.array(ACLActionSchema),
              connectConfiguration: v.array(ACLActionSchema),
              connectConfigurationLink: v.array(ACLActionSchema),
              deployment: v.array(ACLActionSchema),
              deploymentCheck: v.array(ACLActionSchema),
              deploymentCheckPreview: v.array(ACLActionSchema),
              deploymentPreview: v.array(ACLActionSchema),
              deploymentPrivate: v.array(ACLActionSchema),
              deploymentProductionGit: v.array(ACLActionSchema),
              deploymentRollback: v.array(ACLActionSchema),
              domain: v.array(ACLActionSchema),
              domainAcceptDelegation: v.array(ACLActionSchema),
              domainAuthCodes: v.array(ACLActionSchema),
              domainCertificate: v.array(ACLActionSchema),
              domainCheckConfig: v.array(ACLActionSchema),
              domainMove: v.array(ACLActionSchema),
              domainPurchase: v.array(ACLActionSchema),
              domainRecord: v.array(ACLActionSchema),
              domainTransferIn: v.array(ACLActionSchema),
              edgeConfig: v.array(ACLActionSchema),
              edgeConfigItem: v.array(ACLActionSchema),
              edgeConfigToken: v.array(ACLActionSchema),
              endpointVerification: v.array(ACLActionSchema),
              event: v.array(ACLActionSchema),
              fileUpload: v.array(ACLActionSchema),
              gitRepository: v.array(ACLActionSchema),
              integration: v.array(ACLActionSchema),
              integrationConfiguration: v.array(ACLActionSchema),
              integrationConfigurationProjects: v.array(ACLActionSchema),
              integrationConfigurationTransfer: v.array(ACLActionSchema),
              integrationVercelConfigurationOverride: v.array(ACLActionSchema),
              job: v.array(ACLActionSchema),
              logDrain: v.array(ACLActionSchema),
              monitoringChart: v.array(ACLActionSchema),
              monitoringQuery: v.array(ACLActionSchema),
              notificationDomainConfiguration: v.array(ACLActionSchema),
              notificationDomainExpire: v.array(ACLActionSchema),
              notificationDomainMoved: v.array(ACLActionSchema),
              notificationDomainPurchase: v.array(ACLActionSchema),
              notificationDomainRenewal: v.array(ACLActionSchema),
              notificationDomainTransfer: v.array(ACLActionSchema),
              notificationDomainUnverified: v.array(ACLActionSchema),
              notificationPaymentFailed: v.array(ACLActionSchema),
              notificationSpendCap: v.array(ACLActionSchema),
              notificationUsageAlert: v.array(ACLActionSchema),
              openTelemetryEndpoint: v.array(ACLActionSchema),
              passwordProtection: v.array(ACLActionSchema),
              paymentMethod: v.array(ACLActionSchema),
              permissions: v.array(ACLActionSchema),
              previewDeploymentSuffix: v.array(ACLActionSchema),
              proTrialOnboarding: v.array(ACLActionSchema),
              project: v.array(ACLActionSchema),
              projectDeploymentHook: v.array(ACLActionSchema),
              projectDomain: v.array(ACLActionSchema),
              projectDomainMove: v.array(ACLActionSchema),
              projectEnvVars: v.array(ACLActionSchema),
              projectEnvVarsProduction: v.array(ACLActionSchema),
              projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
              projectIntegrationConfiguration: v.array(ACLActionSchema),
              projectLink: v.array(ACLActionSchema),
              projectMember: v.array(ACLActionSchema),
              projectProductionBranch: v.array(ACLActionSchema),
              projectProtectionBypass: v.array(ACLActionSchema),
              projectTransfer: v.array(ACLActionSchema),
              rateLimit: v.array(ACLActionSchema),
              redis: v.array(ACLActionSchema),
              remoteCaching: v.array(ACLActionSchema),
              samlConfig: v.array(ACLActionSchema),
              secret: v.array(ACLActionSchema),
              sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
              sharedEnvVars: v.array(ACLActionSchema),
              sharedEnvVarsProduction: v.array(ACLActionSchema),
              spendCapConfiguration: v.array(ACLActionSchema),
              spendCapState: v.array(ACLActionSchema),
              supportCase: v.array(ACLActionSchema),
              supportCaseComment: v.array(ACLActionSchema),
              team: v.array(ACLActionSchema),
              teamAccessRequest: v.array(ACLActionSchema),
              teamFellowMembership: v.array(ACLActionSchema),
              teamInvite: v.array(ACLActionSchema),
              teamInviteCode: v.array(ACLActionSchema),
              teamJoin: v.array(ACLActionSchema),
              teamOwnMembership: v.array(ACLActionSchema),
              teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
              token: v.array(ACLActionSchema),
              usage: v.array(ACLActionSchema),
              user: v.array(ACLActionSchema),
              userConnection: v.array(ACLActionSchema),
              webAnalytics: v.array(ACLActionSchema),
              webhook: v.array(ACLActionSchema),
              'webhook-event': v.array(ACLActionSchema),
            }),
          ),
        ),
        protectionBypass: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
          ),
        ),
        publicSource: v.optional(v.nullable(v.boolean())),
        rootDirectory: v.optional(v.nullable(v.string())),
        serverlessFunctionRegion: v.optional(v.nullable(v.string())),
        skipGitConnectDuringLink: v.optional(v.boolean()),
        sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
        ssoProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
        ),
        targets: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        transferCompletedAt: v.optional(v.number()),
        transferStartedAt: v.optional(v.number()),
        transferToAccountId: v.optional(v.string()),
        transferredFromAccountId: v.optional(v.string()),
        updatedAt: v.optional(v.number()),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        teamId: v.optional(v.string()),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        teamId: v.optional(v.string()),
        autoExposeSystemEnvs: v.optional(v.boolean()),
        buildCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The build command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        commandForIgnoringBuildStep: v.optional(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        ),
        devCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The dev command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        directoryListing: v.optional(v.boolean()),
        enablePreviewFeedback: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Opt-in to Preview comments on the project level'),
          ),
        ),
        framework: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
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
              ]),
            ),
            v.description(
              'The framework that is being used for this project. When `null` is used no framework is selected',
            ),
          ),
        ),
        gitForkProtection: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            ),
          ),
        ),
        installCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
            v.description('The desired name for the project'),
            v.metadata({ examples: ['a-project-name'] }),
          ),
        ),
        nodeVersion: v.optional(v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x'])),
        outputDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        passwordProtection: v.optional(
          v.pipe(
            v.nullable(
              v.strictObject({
                deploymentType: v.pipe(
                  v.picklist(['all', 'preview']),
                  v.description(
                    'Specify if the password will apply to every Deployment Target or just Preview',
                  ),
                ),
                password: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(72))),
                    v.description('The password that will be used to protect Project Deployments'),
                  ),
                ),
              }),
            ),
            v.description('Allows to protect project deployments with a password'),
          ),
        ),
        publicSource: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
            ),
          ),
        ),
        rootDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
            ),
          ),
        ),
        serverlessFunctionRegion: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
            v.description('The region to deploy Serverless Functions in this project'),
          ),
        ),
        skipGitConnectDuringLink: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        sourceFilesOutsideRootDirectory: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if there are source files outside of the root directory'),
          ),
        ),
        ssoProtection: v.optional(
          v.pipe(
            v.nullable(
              v.strictObject({
                deploymentType: v.pipe(
                  v.optional(v.picklist(['all', 'preview']), 'preview'),
                  v.description(
                    'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                  ),
                ),
              }),
            ),
            v.description(
              'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        accountId: v.string(),
        analytics: v.optional(
          v.object({
            canceledAt: v.nullable(v.number()),
            disabledAt: v.number(),
            enabledAt: v.number(),
            id: v.string(),
            paidAt: v.optional(v.number()),
            sampleRatePercent: v.optional(v.nullable(v.number())),
            spendLimitInDollars: v.optional(v.nullable(v.number())),
          }),
        ),
        autoExposeSystemEnvs: v.optional(v.boolean()),
        buildCommand: v.optional(v.nullable(v.string())),
        commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
        connectConfigurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        devCommand: v.optional(v.nullable(v.string())),
        directoryListing: v.boolean(),
        enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
        env: v.optional(
          v.array(
            v.object({
              configurationId: v.optional(v.nullable(v.string())),
              createdAt: v.optional(v.number()),
              createdBy: v.optional(v.nullable(v.string())),
              decrypted: v.optional(
                v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
              ),
              edgeConfigId: v.optional(v.nullable(v.string())),
              edgeConfigTokenId: v.optional(v.nullable(v.string())),
              gitBranch: v.optional(v.string()),
              id: v.optional(v.string()),
              key: v.string(),
              target: v.optional(
                v.union([
                  v.array(
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ]),
              ),
              type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: v.optional(v.number()),
              updatedBy: v.optional(v.nullable(v.string())),
              value: v.string(),
            }),
          ),
        ),
        framework: v.optional(
          v.nullable(
            v.picklist([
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
            ]),
          ),
        ),
        gitForkProtection: v.optional(v.boolean()),
        hasFloatingAliases: v.optional(v.boolean()),
        id: v.string(),
        installCommand: v.optional(v.nullable(v.string())),
        lastRollbackTarget: v.optional(
          v.nullable(
            v.object({
              fromDeploymentId: v.string(),
              jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
              requestedAt: v.number(),
              toDeploymentId: v.string(),
            }),
          ),
        ),
        latestDeployments: v.optional(
          v.array(
            v.object({
              alias: v.optional(v.array(v.string())),
              aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
              aliasError: v.optional(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
              ),
              aliasFinal: v.optional(v.nullable(v.string())),
              automaticAliases: v.optional(v.array(v.string())),
              buildingAt: v.optional(v.number()),
              builds: v.optional(
                v.array(
                  v.object({
                    dest: v.optional(v.string()),
                    src: v.optional(v.string()),
                    use: v.string(),
                  }),
                ),
              ),
              checksConclusion: v.optional(
                v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
              ),
              checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
              createdAt: v.number(),
              createdIn: v.string(),
              creator: v.nullable(
                v.object({
                  email: v.string(),
                  githubLogin: v.optional(v.string()),
                  gitlabLogin: v.optional(v.string()),
                  uid: v.string(),
                  username: v.string(),
                }),
              ),
              deploymentHostname: v.string(),
              forced: v.optional(v.boolean()),
              id: v.string(),
              meta: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Construct a type with a set of properties K of type T'),
                ),
              ),
              monorepoManager: v.optional(v.nullable(v.string())),
              name: v.string(),
              plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
              previewCommentsEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Whether or not preview comments are enabled for the deployment'),
                  v.metadata({ examples: [false] }),
                ),
              ),
              private: v.boolean(),
              readyAt: v.optional(v.number()),
              readyState: v.picklist([
                'BUILDING',
                'ERROR',
                'INITIALIZING',
                'QUEUED',
                'READY',
                'CANCELED',
              ]),
              requestedAt: v.optional(v.number()),
              target: v.optional(v.nullable(v.string())),
              teamId: v.optional(v.nullable(v.string())),
              type: v.literal('LAMBDAS'),
              url: v.string(),
              userId: v.string(),
              withCache: v.optional(v.boolean()),
            }),
          ),
        ),
        link: v.optional(
          v.union([
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              org: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              repo: v.optional(v.string()),
              repoId: v.optional(v.number()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('github')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              projectId: v.optional(v.string()),
              projectName: v.optional(v.string()),
              projectNameWithNamespace: v.optional(v.string()),
              projectNamespace: v.optional(v.string()),
              projectUrl: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('gitlab')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              name: v.optional(v.string()),
              owner: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              slug: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('bitbucket')),
              updatedAt: v.optional(v.number()),
              uuid: v.optional(v.string()),
              workspaceUuid: v.optional(v.string()),
            }),
          ]),
        ),
        live: v.optional(v.boolean()),
        name: v.string(),
        nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
        outputDirectory: v.optional(v.nullable(v.string())),
        passwordProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['all', 'preview']) })),
        ),
        permissions: v.optional(
          v.partial(
            v.object({
              Monitoring: v.array(ACLActionSchema),
              aliasGlobal: v.array(ACLActionSchema),
              aliasProject: v.array(ACLActionSchema),
              aliasProtectionBypass: v.array(ACLActionSchema),
              analytics: v.array(ACLActionSchema),
              analyticsSampling: v.array(ACLActionSchema),
              analyticsUsage: v.array(ACLActionSchema),
              auditLog: v.array(ACLActionSchema),
              awsBillingIntegration: v.array(ACLActionSchema),
              billingAddress: v.array(ACLActionSchema),
              billingInformation: v.array(ACLActionSchema),
              billingInvoice: v.array(ACLActionSchema),
              billingInvoiceEmailRecipient: v.array(ACLActionSchema),
              billingInvoiceLanguage: v.array(ACLActionSchema),
              billingPlan: v.array(ACLActionSchema),
              billingPurchaseOrder: v.array(ACLActionSchema),
              billingTaxId: v.array(ACLActionSchema),
              cacheArtifact: v.array(ACLActionSchema),
              cacheArtifactUsageEvent: v.array(ACLActionSchema),
              concurrentBuilds: v.array(ACLActionSchema),
              connect: v.array(ACLActionSchema),
              connectConfiguration: v.array(ACLActionSchema),
              connectConfigurationLink: v.array(ACLActionSchema),
              deployment: v.array(ACLActionSchema),
              deploymentCheck: v.array(ACLActionSchema),
              deploymentCheckPreview: v.array(ACLActionSchema),
              deploymentPreview: v.array(ACLActionSchema),
              deploymentPrivate: v.array(ACLActionSchema),
              deploymentProductionGit: v.array(ACLActionSchema),
              deploymentRollback: v.array(ACLActionSchema),
              domain: v.array(ACLActionSchema),
              domainAcceptDelegation: v.array(ACLActionSchema),
              domainAuthCodes: v.array(ACLActionSchema),
              domainCertificate: v.array(ACLActionSchema),
              domainCheckConfig: v.array(ACLActionSchema),
              domainMove: v.array(ACLActionSchema),
              domainPurchase: v.array(ACLActionSchema),
              domainRecord: v.array(ACLActionSchema),
              domainTransferIn: v.array(ACLActionSchema),
              edgeConfig: v.array(ACLActionSchema),
              edgeConfigItem: v.array(ACLActionSchema),
              edgeConfigToken: v.array(ACLActionSchema),
              endpointVerification: v.array(ACLActionSchema),
              event: v.array(ACLActionSchema),
              fileUpload: v.array(ACLActionSchema),
              gitRepository: v.array(ACLActionSchema),
              integration: v.array(ACLActionSchema),
              integrationConfiguration: v.array(ACLActionSchema),
              integrationConfigurationProjects: v.array(ACLActionSchema),
              integrationConfigurationTransfer: v.array(ACLActionSchema),
              integrationVercelConfigurationOverride: v.array(ACLActionSchema),
              job: v.array(ACLActionSchema),
              logDrain: v.array(ACLActionSchema),
              monitoringChart: v.array(ACLActionSchema),
              monitoringQuery: v.array(ACLActionSchema),
              notificationDomainConfiguration: v.array(ACLActionSchema),
              notificationDomainExpire: v.array(ACLActionSchema),
              notificationDomainMoved: v.array(ACLActionSchema),
              notificationDomainPurchase: v.array(ACLActionSchema),
              notificationDomainRenewal: v.array(ACLActionSchema),
              notificationDomainTransfer: v.array(ACLActionSchema),
              notificationDomainUnverified: v.array(ACLActionSchema),
              notificationPaymentFailed: v.array(ACLActionSchema),
              notificationSpendCap: v.array(ACLActionSchema),
              notificationUsageAlert: v.array(ACLActionSchema),
              openTelemetryEndpoint: v.array(ACLActionSchema),
              passwordProtection: v.array(ACLActionSchema),
              paymentMethod: v.array(ACLActionSchema),
              permissions: v.array(ACLActionSchema),
              previewDeploymentSuffix: v.array(ACLActionSchema),
              proTrialOnboarding: v.array(ACLActionSchema),
              project: v.array(ACLActionSchema),
              projectDeploymentHook: v.array(ACLActionSchema),
              projectDomain: v.array(ACLActionSchema),
              projectDomainMove: v.array(ACLActionSchema),
              projectEnvVars: v.array(ACLActionSchema),
              projectEnvVarsProduction: v.array(ACLActionSchema),
              projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
              projectIntegrationConfiguration: v.array(ACLActionSchema),
              projectLink: v.array(ACLActionSchema),
              projectMember: v.array(ACLActionSchema),
              projectProductionBranch: v.array(ACLActionSchema),
              projectProtectionBypass: v.array(ACLActionSchema),
              projectTransfer: v.array(ACLActionSchema),
              rateLimit: v.array(ACLActionSchema),
              redis: v.array(ACLActionSchema),
              remoteCaching: v.array(ACLActionSchema),
              samlConfig: v.array(ACLActionSchema),
              secret: v.array(ACLActionSchema),
              sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
              sharedEnvVars: v.array(ACLActionSchema),
              sharedEnvVarsProduction: v.array(ACLActionSchema),
              spendCapConfiguration: v.array(ACLActionSchema),
              spendCapState: v.array(ACLActionSchema),
              supportCase: v.array(ACLActionSchema),
              supportCaseComment: v.array(ACLActionSchema),
              team: v.array(ACLActionSchema),
              teamAccessRequest: v.array(ACLActionSchema),
              teamFellowMembership: v.array(ACLActionSchema),
              teamInvite: v.array(ACLActionSchema),
              teamInviteCode: v.array(ACLActionSchema),
              teamJoin: v.array(ACLActionSchema),
              teamOwnMembership: v.array(ACLActionSchema),
              teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
              token: v.array(ACLActionSchema),
              usage: v.array(ACLActionSchema),
              user: v.array(ACLActionSchema),
              userConnection: v.array(ACLActionSchema),
              webAnalytics: v.array(ACLActionSchema),
              webhook: v.array(ACLActionSchema),
              'webhook-event': v.array(ACLActionSchema),
            }),
          ),
        ),
        protectionBypass: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
          ),
        ),
        publicSource: v.optional(v.nullable(v.boolean())),
        rootDirectory: v.optional(v.nullable(v.string())),
        serverlessFunctionRegion: v.optional(v.nullable(v.string())),
        skipGitConnectDuringLink: v.optional(v.boolean()),
        sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
        ssoProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['all', 'preview']) })),
        ),
        targets: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        transferCompletedAt: v.optional(v.number()),
        transferStartedAt: v.optional(v.number()),
        transferToAccountId: v.optional(v.string()),
        transferredFromAccountId: v.optional(v.string()),
        updatedAt: v.optional(v.number()),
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
      v.object({
        idOrName: v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ]),
          v.description('The unique project identifier or the project name'),
        ),
        production: v.optional(
          v.pipe(
            v.optional(v.picklist(['true', 'false']), 'false'),
            v.description('Filters only production domains when set to `true`.'),
          ),
        ),
        gitBranch: v.optional(
          v.pipe(v.string(), v.description('Filters domains based on specific branch.')),
        ),
        redirects: v.optional(
          v.pipe(
            v.optional(v.picklist(['true', 'false']), 'true'),
            v.description(
              'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
            ),
          ),
        ),
        redirect: v.optional(
          v.pipe(
            v.string(),
            v.description('Filters domains based on their redirect target.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.picklist(['true', 'false']),
            v.description('Filters domains based on their verification status.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of domains to list from a request (max 100).'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created after this JavaScript timestamp.'),
            v.metadata({ examples: [1609499532000] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created before this JavaScript timestamp.'),
            v.metadata({ examples: [1612264332000] }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
            v.description('Domains sort order by createdAt'),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        domains: v.array(
          v.object({
            apexName: v.string(),
            createdAt: v.optional(v.number()),
            gitBranch: v.optional(v.nullable(v.string())),
            name: v.string(),
            projectId: v.string(),
            redirect: v.optional(v.nullable(v.string())),
            redirectStatusCode: v.optional(
              v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
            ),
            updatedAt: v.optional(v.number()),
            verification: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      domain: v.string(),
                      reason: v.string(),
                      type: v.string(),
                      value: v.string(),
                    }),
                    v.description(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  ),
                ),
                v.description(
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                ),
              ),
            ),
            verified: v.pipe(
              v.boolean(),
              v.description(
                '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
              ),
            ),
          }),
        ),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
        teamId: v.optional(v.string()),
        gitBranch: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('Git branch to link the project domain'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
        redirect: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Target destination domain for redirect'),
            v.metadata({ examples: ['foobar.com'] }),
          ),
        ),
        redirectStatusCode: v.optional(
          v.pipe(
            v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
            v.description('Status code for domain redirect'),
            v.metadata({ examples: [307] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        apexName: v.string(),
        createdAt: v.optional(v.number()),
        gitBranch: v.optional(v.nullable(v.string())),
        name: v.string(),
        projectId: v.string(),
        redirect: v.optional(v.nullable(v.string())),
        redirectStatusCode: v.optional(
          v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
        ),
        updatedAt: v.optional(v.number()),
        verification: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  domain: v.string(),
                  reason: v.string(),
                  type: v.string(),
                  value: v.string(),
                }),
                v.description(
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                ),
              ),
            ),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        verified: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          ),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        apexName: v.string(),
        createdAt: v.optional(v.number()),
        gitBranch: v.optional(v.nullable(v.string())),
        name: v.string(),
        projectId: v.string(),
        redirect: v.optional(v.nullable(v.string())),
        redirectStatusCode: v.optional(
          v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
        ),
        updatedAt: v.optional(v.number()),
        verification: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  domain: v.string(),
                  reason: v.string(),
                  type: v.string(),
                  value: v.string(),
                }),
                v.description(
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                ),
              ),
            ),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        verified: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          ),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({})),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
        teamId: v.optional(v.string()),
        gitBranch: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('Git branch to link the project domain'),
            v.metadata({ examples: [null] }),
          ),
        ),
        redirect: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Target destination domain for redirect'),
            v.metadata({ examples: ['foobar.com'] }),
          ),
        ),
        redirectStatusCode: v.optional(
          v.pipe(
            v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
            v.description('Status code for domain redirect'),
            v.metadata({ examples: [307] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        apexName: v.string(),
        createdAt: v.optional(v.number()),
        gitBranch: v.optional(v.nullable(v.string())),
        name: v.string(),
        projectId: v.string(),
        redirect: v.optional(v.nullable(v.string())),
        redirectStatusCode: v.optional(
          v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
        ),
        updatedAt: v.optional(v.number()),
        verification: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  domain: v.string(),
                  reason: v.string(),
                  type: v.string(),
                  value: v.string(),
                }),
                v.description(
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                ),
              ),
            ),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        verified: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          ),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The domain name you want to verify'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        apexName: v.string(),
        createdAt: v.optional(v.number()),
        gitBranch: v.optional(v.nullable(v.string())),
        name: v.string(),
        projectId: v.string(),
        redirect: v.optional(v.nullable(v.string())),
        redirectStatusCode: v.optional(
          v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
        ),
        updatedAt: v.optional(v.number()),
        verification: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  domain: v.string(),
                  reason: v.string(),
                  type: v.string(),
                  value: v.string(),
                }),
                v.description(
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                ),
              ),
            ),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        verified: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          ),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        gitBranch: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description(
              'If defined, the git branch of the environment variable to filter the results',
            ),
            v.metadata({ examples: ['feature-1'] }),
          ),
        ),
        decrypt: v.optional(
          v.pipe(
            v.picklist(['true', 'false']),
            v.description('If true, the environment variable value will be decrypted'),
            v.metadata({ examples: ['true'], deprecated: true }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description('The source that is calling the endpoint.'),
            v.metadata({ examples: ['vercel-cli:pull'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            configurationId: v.nullable(v.string()),
            createdAt: v.number(),
            createdBy: v.nullable(v.string()),
            decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            edgeConfigId: v.nullable(v.string()),
            edgeConfigTokenId: v.nullable(v.string()),
            gitBranch: v.string(),
            id: v.string(),
            key: v.string(),
            system: v.boolean(),
            target: v.union([
              v.array(
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ),
              v.picklist(['production', 'preview', 'development', 'preview', 'development']),
            ]),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.number(),
            updatedBy: v.nullable(v.string()),
            value: v.string(),
          }),
        ),
        v.object({
          envs: v.array(
            v.partial(
              v.object({
                configurationId: v.nullable(v.string()),
                createdAt: v.number(),
                createdBy: v.nullable(v.string()),
                decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                edgeConfigId: v.nullable(v.string()),
                edgeConfigTokenId: v.nullable(v.string()),
                gitBranch: v.string(),
                id: v.string(),
                key: v.string(),
                system: v.boolean(),
                target: v.union([
                  v.array(
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ]),
                type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                updatedAt: v.number(),
                updatedBy: v.nullable(v.string()),
                value: v.string(),
              }),
            ),
          ),
          pagination: PaginationSchema,
        }),
        v.pipe(
          v.object({
            envs: v.array(
              v.partial(
                v.object({
                  configurationId: v.nullable(v.string()),
                  createdAt: v.number(),
                  createdBy: v.nullable(v.string()),
                  decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                  edgeConfigId: v.nullable(v.string()),
                  edgeConfigTokenId: v.nullable(v.string()),
                  gitBranch: v.string(),
                  id: v.string(),
                  key: v.string(),
                  system: v.boolean(),
                  target: v.union([
                    v.array(
                      v.picklist([
                        'production',
                        'preview',
                        'development',
                        'preview',
                        'development',
                      ]),
                    ),
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ]),
                  type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                  updatedAt: v.number(),
                  updatedBy: v.nullable(v.string()),
                  value: v.string(),
                }),
              ),
            ),
          }),
          v.description('The list of environment variables for the given project'),
        ),
      ]),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique environment variable identifier'),
          v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.array(
          v.object({
            configurationId: v.optional(v.nullable(v.string())),
            createdAt: v.optional(v.number()),
            createdBy: v.optional(v.nullable(v.string())),
            decrypted: v.optional(
              v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            ),
            edgeConfigId: v.optional(v.nullable(v.string())),
            edgeConfigTokenId: v.optional(v.nullable(v.string())),
            gitBranch: v.optional(v.string()),
            id: v.optional(v.string()),
            key: v.string(),
            target: v.optional(
              v.union([
                v.array(
                  v.picklist([
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ]),
                ),
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ]),
            ),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.optional(v.number()),
            updatedBy: v.optional(v.nullable(v.string())),
            value: v.string(),
          }),
        ),
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          system: v.optional(v.boolean()),
          target: v.optional(
            v.union([
              v.array(
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          target: v.optional(
            v.union([
              v.array(
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
      ]),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique environment variable identifier'),
          v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
        ),
        teamId: v.optional(v.string()),
        gitBranch: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('The git branch of the environment variable'),
            v.metadata({ examples: ['feature-1'] }),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the environment variable'),
            v.metadata({ examples: ['GITHUB_APP_ID'] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ]),
            ),
            v.description('The target environment of the environment variable'),
            v.metadata({ examples: [['preview']] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
            v.description('The type of environment variable'),
            v.metadata({ examples: ['plain'] }),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('The value of the environment variable'),
            v.metadata({ examples: ['bkWIjbnxcvo78'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        configurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        createdBy: v.optional(v.nullable(v.string())),
        decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
        edgeConfigId: v.optional(v.nullable(v.string())),
        edgeConfigTokenId: v.optional(v.nullable(v.string())),
        gitBranch: v.optional(v.string()),
        id: v.optional(v.string()),
        key: v.string(),
        target: v.optional(
          v.union([
            v.array(v.picklist(['production', 'preview', 'development', 'preview', 'development'])),
            v.picklist(['production', 'preview', 'development', 'preview', 'development']),
          ]),
        ),
        type: v.picklist(['system', 'encrypted', 'plain', 'sensitive', 'secret']),
        updatedAt: v.optional(v.number()),
        updatedBy: v.optional(v.nullable(v.string())),
        value: v.string(),
      }),
    ),
}
