import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z
        .object({
          createdAt: z.number().nullable().exactOptional(),
          creator: z.string().exactOptional(),
          domain: z.string().exactOptional(),
          id: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          recordType: z
            .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
            .exactOptional(),
          sizeInBytes: z.number(),
          ttl: z.number().exactOptional(),
          type: z.enum(['record', 'record-sys']).exactOptional(),
          value: z.string().exactOptional(),
        })
        .meta({ description: 'List of all edge configs.' }),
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
      z.object({
        teamId: z.string().exactOptional(),
        items: z
          .record(
            z.string(),
            z.xor([
              z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
              z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
            ]),
          )
          .refine((val) => Object.keys(val).every((key) => new RegExp('^[\\\\w-]+$').test(key)))
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
      }),
    )
    .output(
      z
        .object({
          blocking: z.boolean().exactOptional(),
          completedAt: z.number().exactOptional(),
          conclusion: z
            .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
            .exactOptional(),
          createdAt: z.number().exactOptional(),
          deploymentId: z.string().exactOptional(),
          detailsUrl: z.string().exactOptional(),
          externalId: z.string().exactOptional(),
          id: z.string().exactOptional(),
          integrationId: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          output: z
            .object({
              metrics: z
                .object({
                  CLS: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  FCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  LCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  TBT: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  virtualExperienceScore: z
                    .object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          path: z.string().exactOptional(),
          rerequestable: z.boolean().exactOptional(),
          sizeInBytes: z.number(),
          startedAt: z.number().exactOptional(),
          status: z.enum(['registered', 'running', 'completed']).exactOptional(),
          updatedAt: z.number().exactOptional(),
        })
        .meta({ description: 'An Edge Config' }),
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
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
    .output(
      z
        .object({
          createdAt: z.number().nullable().exactOptional(),
          creator: z.string().exactOptional(),
          domain: z.string().exactOptional(),
          id: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          recordType: z
            .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
            .exactOptional(),
          sizeInBytes: z.number(),
          ttl: z.number().exactOptional(),
          type: z.enum(['record', 'record-sys']).exactOptional(),
          value: z.string().exactOptional(),
        })
        .meta({ description: 'The EdgeConfig.' }),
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
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
      }),
    )
    .output(
      z
        .object({
          blocking: z.boolean().exactOptional(),
          completedAt: z.number().exactOptional(),
          conclusion: z
            .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
            .exactOptional(),
          createdAt: z.number().exactOptional(),
          deploymentId: z.string().exactOptional(),
          detailsUrl: z.string().exactOptional(),
          externalId: z.string().exactOptional(),
          id: z.string().exactOptional(),
          integrationId: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          output: z
            .object({
              metrics: z
                .object({
                  CLS: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  FCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  LCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  TBT: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  virtualExperienceScore: z
                    .object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          path: z.string().exactOptional(),
          rerequestable: z.boolean().exactOptional(),
          sizeInBytes: z.number(),
          startedAt: z.number().exactOptional(),
          status: z.enum(['registered', 'running', 'completed']).exactOptional(),
          updatedAt: z.number().exactOptional(),
        })
        .meta({ description: 'An Edge Config' }),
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
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() })),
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
      z.object({
        edgeConfigId: z.string(),
        edgeConfigItemKey: z.string(),
        teamId: z.string().exactOptional(),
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
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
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
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        items: z.array(
          z.xor([
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.xor([z.literal('create'), z.literal('update'), z.literal('upsert')]),
              value: z.xor([
                z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
                z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
              ]),
            }),
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.literal('delete'),
            }),
          ]),
        ),
      }),
    )
    .output(z.object({ status: z.string() })),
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
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        label: z.string().max(52),
      }),
    )
    .output(z.object({ id: z.string(), token: z.string() })),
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
      z.object({ edgeConfigId: z.string(), token: z.string(), teamId: z.string().exactOptional() }),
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
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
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
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        tokens: z.array(z.string()),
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
      z.object({
        email: z.string().meta({ description: 'The user email.', examples: ['user@mail.com'] }),
        tokenName: z
          .string()
          .meta({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        securityCode: z
          .string()
          .meta({
            description:
              'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
            examples: ['Practical Saola'],
          }),
        token: z
          .string()
          .meta({
            description: 'The token used to verify the user accepted the login request',
            examples: ['T1dmvPu36nmyYisXAs7IRzcR'],
          }),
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
      z.object({
        email: z.string().meta({ description: 'Email to verify the login.' }).exactOptional(),
        token: z.string().meta({ description: 'The token returned when the login was requested.' }),
        tokenName: z
          .string()
          .meta({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          })
          .exactOptional(),
        ssoUserId: z
          .string()
          .meta({
            description:
              'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        email: z
          .string()
          .meta({
            description: 'Email address of the authenticated user.',
            examples: ['amy@example.com'],
          }),
        teamId: z
          .string()
          .meta({
            description:
              'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
            examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: 'The user authentication token that can be used to perform API requests.',
            examples: ['1ioXyz9Ue4xdCYGROet1dlKd'],
          }),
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
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to get all checks for',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        checks: z.array(
          z.object({
            completedAt: z.number().exactOptional(),
            conclusion: z
              .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
              .exactOptional(),
            createdAt: z.number(),
            detailsUrl: z.string().exactOptional(),
            id: z.string(),
            integrationId: z.string(),
            name: z.string(),
            output: z
              .object({
                metrics: z
                  .object({
                    CLS: z.object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    }),
                    FCP: z.object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    }),
                    LCP: z.object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    }),
                    TBT: z.object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    }),
                    virtualExperienceScore: z
                      .object({
                        previousValue: z.number().exactOptional(),
                        source: z.literal('web-vitals'),
                        value: z.number().nullable(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            path: z.string().exactOptional(),
            rerequestable: z.boolean(),
            startedAt: z.number().exactOptional(),
            status: z.enum(['registered', 'running', 'completed']),
            updatedAt: z.number(),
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
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to create the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        teamId: z.string().exactOptional(),
        blocking: z
          .boolean()
          .meta({
            description: 'Whether the check should block a deployment from succeeding',
            examples: [true],
          }),
        detailsUrl: z
          .string()
          .meta({
            description: 'URL to display for further details',
            examples: ['http://example.com'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          }),
        path: z
          .string()
          .max(255)
          .meta({ description: 'Path of the page that is being checked', examples: ['/'] })
          .exactOptional(),
        rerequestable: z
          .boolean()
          .meta({
            description:
              'Whether a user should be able to request for the check to be rerun if it fails',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          blocking: z.boolean(),
          completedAt: z.number().exactOptional(),
          conclusion: z
            .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
            .exactOptional(),
          createdAt: z.number(),
          deploymentId: z.string(),
          detailsUrl: z.string().exactOptional(),
          externalId: z.string().exactOptional(),
          id: z.string(),
          integrationId: z.string(),
          name: z.string(),
          output: z
            .object({
              metrics: z
                .object({
                  CLS: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  FCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  LCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  TBT: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  virtualExperienceScore: z
                    .object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          path: z.string().exactOptional(),
          rerequestable: z.boolean().exactOptional(),
          startedAt: z.number().exactOptional(),
          status: z.enum(['registered', 'running', 'completed']),
          updatedAt: z.number(),
        })
        .meta({ description: 'From T, pick a set of properties whose keys are in the union K' }),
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
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to get the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check to fetch',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          createdAt: z.number().nullable().exactOptional(),
          creator: z.string(),
          domain: z.string(),
          id: z.string(),
          name: z.string(),
          recordType: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ttl: z.number().exactOptional(),
          type: z.enum(['record', 'record-sys']),
          value: z.string(),
        })
        .meta({ description: 'From T, pick a set of properties whose keys are in the union K' }),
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
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to update the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check being updated',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        teamId: z.string().exactOptional(),
        conclusion: z
          .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped'])
          .meta({ description: 'The result of the check being run' })
          .exactOptional(),
        detailsUrl: z
          .string()
          .meta({
            description: 'A URL a user may visit to see more information about the check',
            examples: ['https://example.com/check/run/1234abc'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          })
          .exactOptional(),
        output: z
          .object({
            metrics: z
              .strictObject({
                CLS: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Cumulative Layout Shift value to display a delta',
                      examples: [2],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Cumulative Layout Shift value', examples: [4] }),
                }),
                FCP: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous First Contentful Paint value to display a delta',
                      examples: [900],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'First Contentful Paint value', examples: [1200] }),
                }),
                LCP: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Largest Contentful Paint value to display a delta',
                      examples: [1000],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Largest Contentful Paint value', examples: [1200] }),
                }),
                TBT: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Total Blocking Time value to display a delta',
                      examples: [3500],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Total Blocking Time value', examples: [3000] }),
                }),
                virtualExperienceScore: z
                  .object({
                    previousValue: z
                      .int()
                      .min(0)
                      .max(100)
                      .meta({
                        description:
                          'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                        examples: [35],
                      })
                      .exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z
                      .int()
                      .min(0)
                      .max(100)
                      .nullable()
                      .meta({
                        description:
                          'The calculated Virtual Experience Score value, between 0 and 100',
                        examples: [30],
                      }),
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Metrics about the page' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the check Run' })
          .exactOptional(),
        path: z
          .string()
          .max(255)
          .meta({ description: 'Path of the page that is being checked', examples: ['/'] })
          .exactOptional(),
        status: z
          .enum(['running', 'completed'])
          .meta({ description: 'The current status of the check' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          blocking: z.boolean(),
          completedAt: z.number().exactOptional(),
          conclusion: z
            .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
            .exactOptional(),
          createdAt: z.number(),
          deploymentId: z.string(),
          detailsUrl: z.string().exactOptional(),
          externalId: z.string().exactOptional(),
          id: z.string(),
          integrationId: z.string(),
          name: z.string(),
          output: z
            .object({
              metrics: z
                .object({
                  CLS: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  FCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  LCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  TBT: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  virtualExperienceScore: z
                    .object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          path: z.string().exactOptional(),
          rerequestable: z.boolean().exactOptional(),
          startedAt: z.number().exactOptional(),
          status: z.enum(['registered', 'running', 'completed']),
          updatedAt: z.number(),
        })
        .meta({ description: 'From T, pick a set of properties whose keys are in the union K' }),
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
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to rerun the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check to rerun',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  patchV1DomainsRecordsRecordId: oc
    .route({
      method: 'PATCH',
      path: '/v1/domains/records/{recordId}',
      tags: ['dns'],
      summary: 'Update an existing DNS record',
      description: 'Updates an existing DNS record for a domain name.',
    })
    .input(
      z.object({
        recordId: z
          .string()
          .meta({
            description: 'The id of the DNS record',
            examples: ['rec_2qn7pzrx89yxy34vezpd31y9'],
          }),
        teamId: z.string().exactOptional(),
        mxPriority: z
          .int()
          .nullable()
          .meta({ description: 'The MX priority value of the DNS record' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the DNS record', examples: ['example-1'] })
          .exactOptional(),
        srv: z
          .strictObject({
            port: z.int().nullable().meta({ description: '' }),
            priority: z.int().nullable().meta({ description: '' }),
            target: z
              .string()
              .max(255)
              .nullable()
              .meta({ description: '', examples: ['example2.com.'] }),
            weight: z.int().nullable().meta({ description: '' }),
          })
          .nullable()
          .exactOptional(),
        ttl: z
          .int()
          .min(60)
          .max(2147483647)
          .nullable()
          .meta({ description: 'The Time to live (TTL) value of the DNS record', examples: ['60'] })
          .exactOptional(),
        type: z
          .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
          .nullable()
          .meta({ description: 'The type of the DNS record', examples: ['A'] })
          .exactOptional(),
        value: z
          .string()
          .nullable()
          .meta({ description: 'The value of the DNS record', examples: ['google.com'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          createdAt: z.number().nullable().exactOptional(),
          creator: z.string(),
          domain: z.string(),
          id: z.string(),
          name: z.string(),
          recordType: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ttl: z.number().exactOptional(),
          type: z.enum(['record', 'record-sys']),
          value: z.string(),
        })
        .meta({ description: 'From T, pick a set of properties whose keys are in the union K' }),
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
      z.object({
        id: z
          .string()
          .meta({
            description: 'ID of the configuration to check',
            examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z
          .object({
            completedAt: z
              .number()
              .meta({
                description:
                  'A timestamp that tells you when the configuration was installed successfully',
                examples: [1558531915505],
              })
              .exactOptional(),
            createdAt: z
              .number()
              .meta({
                description: 'A timestamp that tells you when the configuration was created',
                examples: [1558531915505],
              }),
            deletedAt: z
              .number()
              .nullable()
              .meta({
                description: 'A timestamp that tells you when the configuration was updated.',
                examples: [1558531915505],
              })
              .exactOptional(),
            disabledAt: z
              .number()
              .meta({
                description:
                  "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                examples: [1558531915505],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'The unique identifier of the configuration',
                examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
              }),
            integrationId: z
              .string()
              .meta({
                description: 'The unique identifier of the app the configuration was created for',
                examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
              }),
            oauthConfiguration: z
              .boolean()
              .meta({
                description:
                  'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                examples: [false],
              })
              .exactOptional(),
            ownerId: z
              .string()
              .meta({
                description: 'The user or team ID that owns the configuration',
                examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
              }),
            projects: z
              .array(z.string())
              .meta({
                description:
                  'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
              })
              .exactOptional(),
            removedLogDrainsAt: z.number().exactOptional(),
            removedProjectEnvsAt: z.number().exactOptional(),
            removedTokensAt: z.number().exactOptional(),
            removedWebhooksAt: z.number().exactOptional(),
            scopes: z
              .array(z.string())
              .meta({
                description: 'The resources that are allowed to be accessed by the configuration.',
                examples: [['read:project', 'read-write:log-drain']],
              }),
            scopesQueue: z
              .array(
                z.object({
                  confirmedAt: z.number().exactOptional(),
                  note: z.string(),
                  requestedAt: z.number(),
                  scopes: z.object({
                    added: z.array(
                      z.enum([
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
                    upgraded: z.array(
                      z.enum([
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
              )
              .exactOptional(),
            slug: z
              .string()
              .meta({
                description: 'The slug of the integration the configuration is created for.',
                examples: ['slack'],
              }),
            source: z
              .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
              .meta({
                description:
                  'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                examples: ['marketplace'],
              })
              .exactOptional(),
            teamId: z
              .string()
              .nullable()
              .meta({
                description:
                  'When the configuration was created for a team, this will show the ID of the team.',
                examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
              })
              .exactOptional(),
            type: z.literal('integration-configuration'),
            updatedAt: z
              .number()
              .meta({
                description: 'A timestamp that tells you when the configuration was updated.',
                examples: [1558531915505],
              }),
            userId: z
              .string()
              .meta({
                description: 'The ID of the user that created the configuration.',
                examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
              }),
          })
          .meta({ description: 'Make all properties in T optional' }),
        z.object({
          canConfigureOpenTelemetry: z.boolean().exactOptional(),
          completedAt: z
            .number()
            .meta({
              description:
                'A timestamp that tells you when the configuration was installed successfully',
              examples: [1558531915505],
            })
            .exactOptional(),
          createdAt: z
            .number()
            .meta({
              description: 'A timestamp that tells you when the configuration was created',
              examples: [1558531915505],
            }),
          disabledAt: z
            .number()
            .meta({
              description:
                "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
              examples: [1558531915505],
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the configuration',
              examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
            }),
          integrationId: z
            .string()
            .meta({
              description: 'The unique identifier of the app the configuration was created for',
              examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
            }),
          oauthConfiguration: z
            .boolean()
            .meta({
              description:
                'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
              examples: [false],
            })
            .exactOptional(),
          ownerId: z
            .string()
            .meta({
              description: 'The user or team ID that owns the configuration',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            }),
          projectSelection: z
            .enum(['selected', 'all'])
            .meta({
              description:
                'A string representing the permission for projects. Possible values are `all` or `selected`.',
              examples: ['all'],
            }),
          projects: z
            .array(z.string())
            .meta({
              description:
                'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
              examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
            })
            .exactOptional(),
          scopes: z
            .array(z.string())
            .meta({
              description: 'The resources that are allowed to be accessed by the configuration.',
              examples: [['read:project', 'read-write:log-drain']],
            }),
          slug: z
            .string()
            .meta({
              description: 'The slug of the integration the configuration is created for.',
              examples: ['slack'],
            }),
          source: z
            .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
            .meta({
              description:
                'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
              examples: ['marketplace'],
            })
            .exactOptional(),
          teamId: z
            .string()
            .nullable()
            .meta({
              description:
                'When the configuration was created for a team, this will show the ID of the team.',
              examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
            })
            .exactOptional(),
          updatedAt: z
            .number()
            .meta({
              description: 'A timestamp that tells you when the configuration was updated.',
              examples: [1558531915505],
            }),
          userId: z
            .string()
            .meta({
              description: 'The ID of the user that created the configuration.',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            }),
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
    .input(z.object({ id: z.string(), teamId: z.string().exactOptional() })),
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
    .input(z.object({ view: z.enum(['account', 'project']), teamId: z.string().exactOptional() }))
    .output(
      z.xor([
        z.array(
          z
            .object({
              completedAt: z
                .number()
                .meta({
                  description:
                    'A timestamp that tells you when the configuration was installed successfully',
                  examples: [1558531915505],
                })
                .exactOptional(),
              createdAt: z
                .number()
                .meta({
                  description: 'A timestamp that tells you when the configuration was created',
                  examples: [1558531915505],
                }),
              deletedAt: z
                .number()
                .nullable()
                .meta({
                  description: 'A timestamp that tells you when the configuration was updated.',
                  examples: [1558531915505],
                })
                .exactOptional(),
              disabledAt: z
                .number()
                .meta({
                  description:
                    "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                  examples: [1558531915505],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The unique identifier of the configuration',
                  examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                }),
              integrationId: z
                .string()
                .meta({
                  description: 'The unique identifier of the app the configuration was created for',
                  examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                }),
              oauthConfiguration: z
                .boolean()
                .meta({
                  description:
                    'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                  examples: [false],
                })
                .exactOptional(),
              ownerId: z
                .string()
                .meta({
                  description: 'The user or team ID that owns the configuration',
                  examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                }),
              projects: z
                .array(z.string())
                .meta({
                  description:
                    'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                  examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                })
                .exactOptional(),
              removedLogDrainsAt: z.number().exactOptional(),
              removedProjectEnvsAt: z.number().exactOptional(),
              removedTokensAt: z.number().exactOptional(),
              removedWebhooksAt: z.number().exactOptional(),
              scopes: z
                .array(z.string())
                .meta({
                  description:
                    'The resources that are allowed to be accessed by the configuration.',
                  examples: [['read:project', 'read-write:log-drain']],
                }),
              scopesQueue: z
                .array(
                  z.object({
                    confirmedAt: z.number().exactOptional(),
                    note: z.string(),
                    requestedAt: z.number(),
                    scopes: z.object({
                      added: z.array(
                        z.enum([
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
                      upgraded: z.array(
                        z.enum([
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
                )
                .exactOptional(),
              slug: z
                .string()
                .meta({
                  description: 'The slug of the integration the configuration is created for.',
                  examples: ['slack'],
                }),
              source: z
                .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
                .meta({
                  description:
                    'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                  examples: ['marketplace'],
                })
                .exactOptional(),
              teamId: z
                .string()
                .nullable()
                .meta({
                  description:
                    'When the configuration was created for a team, this will show the ID of the team.',
                  examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                })
                .exactOptional(),
              type: z.literal('integration-configuration'),
              updatedAt: z
                .number()
                .meta({
                  description: 'A timestamp that tells you when the configuration was updated.',
                  examples: [1558531915505],
                }),
              userId: z
                .string()
                .meta({
                  description: 'The ID of the user that created the configuration.',
                  examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                }),
            })
            .meta({ description: 'Make all properties in T optional' }),
        ),
        z.array(
          z.object({
            completedAt: z
              .number()
              .meta({
                description:
                  'A timestamp that tells you when the configuration was installed successfully',
                examples: [1558531915505],
              })
              .exactOptional(),
            createdAt: z
              .number()
              .meta({
                description: 'A timestamp that tells you when the configuration was created',
                examples: [1558531915505],
              }),
            deletedAt: z
              .number()
              .nullable()
              .meta({
                description: 'A timestamp that tells you when the configuration was updated.',
                examples: [1558531915505],
              })
              .exactOptional(),
            disabledAt: z
              .number()
              .meta({
                description:
                  "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                examples: [1558531915505],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'The unique identifier of the configuration',
                examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
              }),
            integration: z.object({
              assignedBetaLabelAt: z.number().exactOptional(),
              category: z.string(),
              flags: z.array(z.string()).exactOptional(),
              icon: z.string(),
              isLegacy: z.boolean(),
              name: z.string(),
            }),
            integrationId: z
              .string()
              .meta({
                description: 'The unique identifier of the app the configuration was created for',
                examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
              }),
            oauthConfiguration: z
              .boolean()
              .meta({
                description:
                  'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                examples: [false],
              })
              .exactOptional(),
            ownerId: z
              .string()
              .meta({
                description: 'The user or team ID that owns the configuration',
                examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
              }),
            projects: z
              .array(z.string())
              .meta({
                description:
                  'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
              })
              .exactOptional(),
            removedLogDrainsAt: z.number().exactOptional(),
            removedProjectEnvsAt: z.number().exactOptional(),
            removedTokensAt: z.number().exactOptional(),
            removedWebhooksAt: z.number().exactOptional(),
            scopes: z
              .array(z.string())
              .meta({
                description: 'The resources that are allowed to be accessed by the configuration.',
                examples: [['read:project', 'read-write:log-drain']],
              }),
            scopesQueue: z
              .array(
                z.object({
                  confirmedAt: z.number().exactOptional(),
                  note: z.string(),
                  requestedAt: z.number(),
                  scopes: z.object({
                    added: z.array(
                      z.enum([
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
                    upgraded: z.array(
                      z.enum([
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
              )
              .exactOptional(),
            slug: z
              .string()
              .meta({
                description: 'The slug of the integration the configuration is created for.',
                examples: ['slack'],
              }),
            source: z
              .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
              .meta({
                description:
                  'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                examples: ['marketplace'],
              })
              .exactOptional(),
            teamId: z
              .string()
              .nullable()
              .meta({
                description:
                  'When the configuration was created for a team, this will show the ID of the team.',
                examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
              })
              .exactOptional(),
            type: z.literal('integration-configuration'),
            updatedAt: z
              .number()
              .meta({
                description: 'A timestamp that tells you when the configuration was updated.',
                examples: [1558531915505],
              }),
            userId: z
              .string()
              .meta({
                description: 'The ID of the user that created the configuration.',
                examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
              }),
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
      z.object({
        provider: z.enum(['github', 'gitlab', 'bitbucket']).exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.xor([z.string(), z.number()]),
          name: z.string().exactOptional(),
          ownerType: z.string(),
          provider: z.string(),
          slug: z.string(),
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
      z.object({
        id: z.string().meta({ description: 'ID of the log drain to be deleted' }),
        teamId: z.string().exactOptional(),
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
      z.object({
        query: z.string().exactOptional(),
        namespaceId: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.string(),
          ])
          .nullable()
          .exactOptional(),
        provider: z.enum(['github', 'gitlab', 'bitbucket']).exactOptional(),
        installationId: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        gitAccount: z.object({
          namespaceId: z.xor([z.string(), z.number()]).nullable(),
          provider: z.enum(['github', 'gitlab', 'bitbucket']),
        }),
        repos: z.array(
          z.object({
            defaultBranch: z.string(),
            id: z.xor([z.string(), z.number()]),
            name: z.string(),
            namespace: z.string(),
            ownerType: z.enum(['team', 'user']),
            private: z.boolean(),
            slug: z.string(),
            updatedAt: z.number(),
            url: z.string(),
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
      z.object({
        projectId: z
          .string()
          .regex(/^[a-zA-z0-9_]+$/)
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          branch: z
            .string()
            .meta({ description: 'The branch to filter logs by', examples: ['main'] })
            .exactOptional(),
          configurationId: z
            .string()
            .meta({ description: 'The ID of the related integration configuration' })
            .exactOptional(),
          createdAt: z
            .number()
            .meta({
              description:
                'A number containing the date when the log-drain was created in in milliseconds',
              examples: [1567024758130],
            }),
          deliveryFormat: z
            .enum(['json', 'ndjson', 'syslog'])
            .meta({
              description: 'The log-drain defined delivery format',
              examples: [['lambda', 'build']],
            }),
          environment: z
            .enum(['preview', 'production'])
            .meta({ description: 'The environment to filter logs by', examples: ['production'] })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description: 'Construct a type with a set of properties K of type T',
              examples: [{ foo: 'bar' }],
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'The log-drain id', examples: ['ld_GflD6EYyo7F4ViYS'] }),
          ownerId: z
            .string()
            .meta({
              description: 'The unique ID of the team the deployment belongs to',
              examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
            }),
          projectIds: z
            .array(z.string())
            .meta({
              description: 'The ID of the projects the deployment is associated with',
              examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
            })
            .exactOptional(),
          sources: z
            .array(
              z
                .enum(['static', 'lambda', 'build', 'edge', 'external'])
                .meta({
                  description: 'The log-drain defined sources',
                  examples: [['lambda', 'build']],
                }),
            )
            .meta({ description: 'The log-drain defined sources', examples: [['lambda', 'build']] })
            .exactOptional(),
          type: z
            .enum(['json', 'ndjson', 'syslog'])
            .meta({
              description: 'The log-drain defined delivery format',
              examples: [['lambda', 'build']],
            }),
          url: z
            .string()
            .meta({
              description: 'A string with the URL of the log-drain',
              examples: ['https://my-log-drain.com'],
            }),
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
      z.object({
        teamId: z.string().exactOptional(),
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson'])
          .meta({ description: 'The delivery log format', examples: ['json'] }),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to be sent together with the request' })
          .exactOptional(),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        sources: z
          .array(z.enum(['static', 'lambda', 'build', 'edge', 'external']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        url: z
          .url()
          .regex(/^(http|https)?:\/\//)
          .meta({ description: 'The log drain url' }),
      }),
    )
    .output(
      z.object({
        branch: z
          .string()
          .meta({ description: 'The branch to filter logs by', examples: ['main'] })
          .exactOptional(),
        configurationId: z
          .string()
          .meta({ description: 'The ID of the related integration configuration' })
          .exactOptional(),
        createdAt: z
          .number()
          .meta({
            description:
              'A number containing the date when the log-drain was created in in milliseconds',
            examples: [1567024758130],
          }),
        deliveryFormat: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({
            description: 'The log-drain defined delivery format',
            examples: [['lambda', 'build']],
          }),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment to filter logs by', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({
            description: 'The key/value pairs that will be sent as headers to the log-drain',
            examples: [{ foo: 'bar' }],
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The log-drain id', examples: ['ld_GflD6EYyo7F4ViYS'] }),
        ownerId: z
          .string()
          .meta({
            description: 'The unique ID of the team the deployment belongs to',
            examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
          }),
        projectIds: z
          .array(z.string())
          .meta({
            description: 'The ID of the projects the deployment is associated with',
            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          })
          .exactOptional(),
        secret: z
          .string()
          .meta({ description: 'The secret to validate the log-drain payload' })
          .exactOptional(),
        sources: z
          .array(
            z
              .enum(['static', 'lambda', 'build', 'edge', 'external'])
              .meta({
                description: 'The log-drain defined sources',
                examples: [['lambda', 'build']],
              }),
          )
          .meta({ description: 'The log-drain defined sources', examples: [['lambda', 'build']] })
          .exactOptional(),
        type: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({
            description: 'The log-drain defined delivery format',
            examples: [['lambda', 'build']],
          }),
        url: z
          .string()
          .meta({
            description: 'A string with the URL of the log-drain',
            examples: ['https://my-log-drain.com'],
          }),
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
    .input(z.object({ id: z.string(), teamId: z.string().exactOptional() }))
    .output(
      z.object({
        branch: z
          .string()
          .meta({ description: 'The branch to filter logs by', examples: ['main'] })
          .exactOptional(),
        configurationId: z
          .string()
          .meta({ description: 'The ID of the related integration configuration' })
          .exactOptional(),
        createdAt: z
          .number()
          .meta({
            description:
              'A number containing the date when the log-drain was created in in milliseconds',
            examples: [1567024758130],
          }),
        deliveryFormat: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({
            description: 'The log-drain defined delivery format',
            examples: [['lambda', 'build']],
          }),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment to filter logs by', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({
            description: 'Construct a type with a set of properties K of type T',
            examples: [{ foo: 'bar' }],
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The log-drain id', examples: ['ld_GflD6EYyo7F4ViYS'] }),
        ownerId: z
          .string()
          .meta({
            description: 'The unique ID of the team the deployment belongs to',
            examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
          }),
        projectIds: z
          .array(z.string())
          .meta({
            description: 'The ID of the projects the deployment is associated with',
            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          })
          .exactOptional(),
        sources: z
          .array(
            z
              .enum(['static', 'lambda', 'build', 'edge', 'external'])
              .meta({
                description: 'The log-drain defined sources',
                examples: [['lambda', 'build']],
              }),
          )
          .meta({ description: 'The log-drain defined sources', examples: [['lambda', 'build']] })
          .exactOptional(),
        type: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({
            description: 'The log-drain defined delivery format',
            examples: [['lambda', 'build']],
          }),
        url: z
          .string()
          .meta({
            description: 'A string with the URL of the log-drain',
            examples: ['https://my-log-drain.com'],
          }),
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
    .input(z.object({ id: z.string(), teamId: z.string().exactOptional() })),
  getV1ProjectsIdOrNameEnvId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{idOrName}/env/{id}',
      tags: ['projects'],
      summary: 'Retrieve the decrypted value of an environment variable of a project by id',
      description: 'Retrieve the environment variable for a given project.',
    })
    .input(
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique ID for the environment variable to get the decrypted value.',
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        configurationId: z.string().nullable().exactOptional(),
        createdAt: z.number().exactOptional(),
        createdBy: z.string().nullable().exactOptional(),
        decrypted: z
          .boolean()
          .meta({ description: 'Whether `value` is decrypted.' })
          .exactOptional(),
        edgeConfigId: z.string().nullable().exactOptional(),
        edgeConfigTokenId: z.string().nullable().exactOptional(),
        gitBranch: z.string().exactOptional(),
        id: z.string().exactOptional(),
        key: z.string(),
        target: z
          .xor([
            z.array(z.enum(['production', 'preview', 'development', 'preview', 'development'])),
            z.enum(['production', 'preview', 'development', 'preview', 'development']),
          ])
          .exactOptional(),
        type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
        updatedAt: z.number().exactOptional(),
        updatedBy: z.string().nullable().exactOptional(),
        value: z.string(),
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
      z.strictObject({
        name: z
          .string()
          .max(256)
          .meta({
            description:
              'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
            examples: ['A Random Team'],
          })
          .exactOptional(),
        slug: z
          .string()
          .max(48)
          .meta({ description: 'The desired slug for the Team', examples: ['a-random-team'] }),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({
              description: 'Id of the created team',
              examples: ['team_nLlpyC6RE1qxqglFKbrMxlud'],
            }),
        })
        .meta({ description: 'The team was created successfuly' }),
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
      z.object({
        teamId: z.string(),
        reasons: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description: 'Description of the reason why the team is being deleted.',
                  }),
                slug: z
                  .string()
                  .meta({
                    description: 'Idenitifier slug of the reason why the team is being deleted.',
                  }),
              })
              .meta({
                description: 'An object describing the reason why the team is being deleted.',
              }),
          )
          .meta({
            description:
              'Optional array of objects that describe the reason why the team is being deleted.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({
              description: 'The ID of the deleted Team',
              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
            }),
        })
        .meta({ description: 'The Team was successfuly deleted' }),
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
      z.object({
        inviteId: z
          .string()
          .meta({
            description: 'The Team invite code ID.',
            examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'],
          }),
        teamId: z.string(),
      }),
    )
    .output(z.object({ id: z.string().meta({ description: 'ID of the team.' }) })),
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
      z.object({
        teamId: z.string(),
        email: z
          .email()
          .meta({
            description: 'The email address of the user to invite',
            examples: ['john@example.com'],
          })
          .exactOptional(),
        role: z.any().exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'The id of the user to invite',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          email: z
            .string()
            .meta({ description: 'The email of the invited user', examples: ['john@user.co'] }),
          role: z
            .string()
            .meta({ description: 'The role used for the invitation', examples: ['MEMBER'] }),
          uid: z
            .string()
            .meta({
              description: 'The ID of the invited user',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            }),
          username: z
            .string()
            .meta({ description: 'The username of the invited user', examples: ['john-doe'] }),
        })
        .meta({ description: 'The member was successfully added to the team' }),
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
      z.object({
        teamId: z.string(),
        inviteCode: z
          .string()
          .meta({
            description: 'The invite code to join the team.',
            examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          from: z
            .string()
            .meta({ description: 'The origin of how the user joined.', examples: ['email'] }),
          name: z
            .string()
            .meta({ description: 'The name of the team the user joined.', examples: ['My Team'] }),
          slug: z
            .string()
            .meta({ description: 'The slug of the team the user joined.', examples: ['my-team'] }),
          teamId: z
            .string()
            .meta({
              description: 'The ID of the team the user joined.',
              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
            }),
        })
        .meta({ description: 'Successfully joined a team.' }),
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
      z.object({
        uid: z
          .string()
          .meta({
            description: 'The user ID of the member.',
            examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
          }),
        teamId: z.string(),
      }),
    )
    .output(z.object({ id: z.string().meta({ description: 'ID of the team.' }) })),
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
      z.object({
        uid: z
          .string()
          .meta({ description: 'The ID of the member.', examples: ['ndfasllgPyCtREAqxxdyFKb'] }),
        teamId: z.string(),
        confirmed: z
          .literal(true)
          .meta({
            description: 'Accept a user who requested access to the team.',
            examples: [true],
          })
          .exactOptional(),
        joinedFrom: z.strictObject({ ssoUserId: z.null().exactOptional() }).exactOptional(),
        role: z
          .string()
          .meta({
            description: 'The role in the team of the member.',
            examples: [['MEMBER', 'VIEWER']],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string().meta({ description: 'ID of the team.' }) })),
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
      z.object({
        teamId: z.string(),
        joinedFrom: z.strictObject({
          commitId: z
            .string()
            .meta({
              description: 'The commit sha if the origin is a git provider.',
              examples: ['f498d25d8bd654b578716203be73084b31130cd7'],
            })
            .exactOptional(),
          gitUserId: z
            .xor([z.string(), z.number()])
            .meta({
              description: 'The ID of the Git account of the user who requests access.',
              examples: [103053343],
            })
            .exactOptional(),
          gitUserLogin: z
            .string()
            .meta({
              description: 'The login name for the Git account of the user who requests access.',
              examples: ['jane-doe'],
            })
            .exactOptional(),
          origin: z
            .enum(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback'])
            .meta({ description: 'The origin of the request.', examples: ['github'] }),
          repoId: z
            .string()
            .meta({
              description: 'The ID of the repository for the given Git provider.',
              examples: ['67753070'],
            })
            .exactOptional(),
          repoPath: z
            .string()
            .meta({
              description: 'The path to the repository for the given Git provider.',
              examples: ['jane-doe/example'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        accessRequestedAt: z.number().exactOptional(),
        bitbucket: z.object({ login: z.string().exactOptional() }).nullable(),
        confirmed: z.boolean().exactOptional(),
        github: z.object({ login: z.string().exactOptional() }).nullable(),
        gitlab: z.object({ login: z.string().exactOptional() }).nullable(),
        joinedFrom: z
          .object({
            commitId: z.string().exactOptional(),
            dsyncConnectedAt: z.number().exactOptional(),
            dsyncUserId: z.string().exactOptional(),
            gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
            gitUserLogin: z.string().exactOptional(),
            idpUserId: z.string().exactOptional(),
            origin: z.enum([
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
            repoId: z.string().exactOptional(),
            repoPath: z.string().exactOptional(),
            ssoConnectedAt: z.number().exactOptional(),
            ssoUserId: z.string().exactOptional(),
          })
          .exactOptional(),
        teamName: z.string(),
        teamSlug: z.string(),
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
    .input(z.object({ userId: z.string(), teamId: z.string() }))
    .output(
      z.object({
        accessRequestedAt: z
          .number()
          .meta({
            description: 'Timestamp in milliseconds when the user requested access to the team.',
            examples: [1588720733602],
          }),
        bitbucket: z
          .object({ login: z.string().exactOptional() })
          .nullable()
          .meta({ description: 'Map of the connected Bitbucket account.' }),
        confirmed: z
          .boolean()
          .meta({
            description:
              "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
            examples: [false],
          }),
        github: z
          .object({ login: z.string().exactOptional() })
          .nullable()
          .meta({ description: 'Map of the connected GitHub account.' }),
        gitlab: z
          .object({ login: z.string().exactOptional() })
          .nullable()
          .meta({ description: 'Map of the connected GitLab account.' }),
        joinedFrom: z
          .object({
            commitId: z.string().exactOptional(),
            dsyncConnectedAt: z.number().exactOptional(),
            dsyncUserId: z.string().exactOptional(),
            gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
            gitUserLogin: z.string().exactOptional(),
            idpUserId: z.string().exactOptional(),
            origin: z.enum([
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
            repoId: z.string().exactOptional(),
            repoPath: z.string().exactOptional(),
            ssoConnectedAt: z.number().exactOptional(),
            ssoUserId: z.string().exactOptional(),
          })
          .meta({ description: 'A map that describes the origin from where the user joined.' }),
        teamName: z.string().meta({ description: 'The name of the team.', examples: ['My Team'] }),
        teamSlug: z.string().meta({ description: 'The slug of the team.', examples: ['my-team'] }),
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
      z.strictObject({
        reasons: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description: 'Description of the reason why the User account is being deleted.',
                  }),
                slug: z
                  .string()
                  .meta({
                    description:
                      'Idenitifier slug of the reason why the User account is being deleted.',
                  }),
              })
              .meta({
                description:
                  'An object describing the reason why the User account is being deleted.',
              }),
          )
          .meta({
            description:
              'Optional array of objects that describe the reason why the User account is being deleted.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        email: z
          .string()
          .meta({ description: 'Email address of the User who has initiated deletion.' }),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the User who has initiated deletion.' }),
        message: z
          .string()
          .meta({
            description: 'User deletion progress status.',
            examples: ['Verification email sent'],
          }),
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
      z.object({
        projectId: z
          .string()
          .regex(/^[a-zA-z0-9_]+$/)
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.array(
          z.object({
            createdAt: z
              .number()
              .meta({
                description:
                  'A number containing the date when the webhook was created in in milliseconds',
                examples: [1567024758130],
              }),
            events: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
              )
              .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
            id: z
              .string()
              .meta({ description: 'The webhook id', examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
            ownerId: z
              .string()
              .meta({
                description: 'The unique ID of the team the webhook belongs to',
                examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
              }),
            projectIds: z
              .array(z.string())
              .meta({
                description: 'The ID of the projects the webhook is associated with',
                examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
              })
              .exactOptional(),
            projectsMetadata: z
              .array(
                z.object({
                  framework: z
                    .enum([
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
                    ])
                    .nullable()
                    .exactOptional(),
                  id: z.string(),
                  latestDeployment: z.string().exactOptional(),
                  name: z.string(),
                }),
              )
              .nullable(),
            updatedAt: z
              .number()
              .meta({
                description:
                  'A number containing the date when the webhook was updated in in milliseconds',
                examples: [1567024758130],
              }),
            url: z
              .string()
              .meta({
                description: 'A string with the URL of the webhook',
                examples: ['https://my-webhook.com'],
              }),
          }),
        ),
        z.array(
          z.object({
            createdAt: z
              .number()
              .meta({
                description:
                  'A number containing the date when the webhook was created in in milliseconds',
                examples: [1567024758130],
              }),
            events: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
              )
              .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
            id: z
              .string()
              .meta({ description: 'The webhook id', examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
            ownerId: z
              .string()
              .meta({
                description: 'The unique ID of the team the webhook belongs to',
                examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
              }),
            projectIds: z
              .array(z.string())
              .meta({
                description: 'The ID of the projects the webhook is associated with',
                examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
              })
              .exactOptional(),
            updatedAt: z
              .number()
              .meta({
                description:
                  'A number containing the date when the webhook was updated in in milliseconds',
                examples: [1567024758130],
              }),
            url: z
              .string()
              .meta({
                description: 'A string with the URL of the webhook',
                examples: ['https://my-webhook.com'],
              }),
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
      z.object({
        teamId: z.string().exactOptional(),
        events: z
          .array(
            z.enum([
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
          )
          .min(1),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        url: z.url().regex(/^https?:\/\//),
      }),
    )
    .output(
      z.object({
        createdAt: z
          .number()
          .meta({
            description:
              'A number containing the date when the webhook was created in in milliseconds',
            examples: [1567024758130],
          }),
        events: z
          .array(
            z
              .enum([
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
              ])
              .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
          )
          .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
        id: z
          .string()
          .meta({ description: 'The webhook id', examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
        ownerId: z
          .string()
          .meta({
            description: 'The unique ID of the team the webhook belongs to',
            examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
          }),
        projectIds: z
          .array(z.string())
          .meta({
            description: 'The ID of the projects the webhook is associated with',
            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          })
          .exactOptional(),
        secret: z.string().meta({ description: 'The webhook secret used to sign the payload' }),
        updatedAt: z
          .number()
          .meta({
            description:
              'A number containing the date when the webhook was updated in in milliseconds',
            examples: [1567024758130],
          }),
        url: z
          .string()
          .meta({
            description: 'A string with the URL of the webhook',
            examples: ['https://my-webhook.com'],
          }),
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
    .input(z.object({ id: z.string(), teamId: z.string().exactOptional() }))
    .output(
      z.object({
        createdAt: z
          .number()
          .meta({
            description:
              'A number containing the date when the webhook was created in in milliseconds',
            examples: [1567024758130],
          }),
        events: z
          .array(
            z
              .enum([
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
              ])
              .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
          )
          .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
        id: z
          .string()
          .meta({ description: 'The webhook id', examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
        ownerId: z
          .string()
          .meta({
            description: 'The unique ID of the team the webhook belongs to',
            examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
          }),
        projectIds: z
          .array(z.string())
          .meta({
            description: 'The ID of the projects the webhook is associated with',
            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          })
          .exactOptional(),
        updatedAt: z
          .number()
          .meta({
            description:
              'A number containing the date when the webhook was updated in in milliseconds',
            examples: [1567024758130],
          }),
        url: z
          .string()
          .meta({
            description: 'A string with the URL of the webhook',
            examples: ['https://my-webhook.com'],
          }),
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
    .input(z.object({ id: z.string(), teamId: z.string().exactOptional() })),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.array(
          z.object({
            configurationId: z.string().nullable().exactOptional(),
            createdAt: z.number().exactOptional(),
            createdBy: z.string().nullable().exactOptional(),
            decrypted: z
              .boolean()
              .meta({ description: 'Whether `value` is decrypted.' })
              .exactOptional(),
            edgeConfigId: z.string().nullable().exactOptional(),
            edgeConfigTokenId: z.string().nullable().exactOptional(),
            gitBranch: z.string().exactOptional(),
            id: z.string().exactOptional(),
            key: z.string(),
            target: z
              .xor([
                z.array(
                  z.enum([
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ]),
                ),
                z.enum([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ])
              .exactOptional(),
            type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: z.number().exactOptional(),
            updatedBy: z.string().nullable().exactOptional(),
            value: z.string(),
          }),
        ),
        z.object({
          configurationId: z.string().nullable().exactOptional(),
          createdAt: z.number().exactOptional(),
          createdBy: z.string().nullable().exactOptional(),
          decrypted: z
            .boolean()
            .meta({ description: 'Whether `value` is decrypted.' })
            .exactOptional(),
          edgeConfigId: z.string().nullable().exactOptional(),
          edgeConfigTokenId: z.string().nullable().exactOptional(),
          gitBranch: z.string().exactOptional(),
          id: z.string().exactOptional(),
          key: z.string().exactOptional(),
          system: z.boolean().exactOptional(),
          target: z
            .xor([
              z.array(
                z.enum([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              z.enum([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ])
            .exactOptional(),
          type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']).exactOptional(),
          updatedAt: z.number().exactOptional(),
          updatedBy: z.string().nullable().exactOptional(),
          value: z.string().exactOptional(),
        }),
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
      z.object({
        deploymentId: z.string().meta({ description: 'The deployment unique identifier' }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        builds: z.array(
          z
            .object({
              config: z
                .object({
                  distDir: z.string().exactOptional(),
                  forceBuildIn: z.string().exactOptional(),
                  reuseWorkPathFrom: z.string().exactOptional(),
                  zeroConfig: z.boolean().exactOptional(),
                })
                .meta({
                  description: "An object that contains the Build's configuration",
                  examples: [{ zeroConfig: true }],
                })
                .exactOptional(),
              copiedFrom: z.string().exactOptional(),
              createdAt: z
                .number()
                .meta({
                  description: 'The time at which the Build was created',
                  examples: [1567071524208],
                })
                .exactOptional(),
              createdIn: z
                .string()
                .meta({
                  description: 'The region where the Build was first created',
                  examples: ['sfo1'],
                })
                .exactOptional(),
              deployedAt: z
                .number()
                .meta({
                  description: 'The time at which the Build was deployed',
                  examples: [1567071598563],
                })
                .exactOptional(),
              deploymentId: z
                .string()
                .meta({
                  description: 'The unique identifier of the deployment',
                  examples: ['dpl_BRGyoU2Jzzwx7myBnqv3xjRDD2GnHTwUWyFybnrUvjDD'],
                }),
              entrypoint: z
                .string()
                .meta({
                  description: 'The entrypoint of the deployment',
                  examples: ['api/index.js'],
                }),
              fingerprint: z
                .string()
                .nullable()
                .meta({
                  description:
                    'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
                  examples: [null],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The unique identifier of the Build',
                  examples: ['bld_q5fj68jh7eewfe8'],
                }),
              output: z
                .array(
                  z
                    .object({
                      digest: z.string().meta({ description: 'The SHA1 of the file' }),
                      edge: z
                        .object({
                          regions: z
                            .array(z.string())
                            .nullable()
                            .meta({
                              description:
                                'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                            }),
                        })
                        .nullable()
                        .meta({ description: 'Exists if the output is an edge function.' })
                        .exactOptional(),
                      lambda: z
                        .object({
                          deployedTo: z.array(z.string()),
                          functionName: z.string(),
                          layers: z.array(z.string()).exactOptional(),
                          memorySize: z.number().exactOptional(),
                          timeout: z.number().exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                        })
                        .exactOptional(),
                      mode: z.number().meta({ description: 'The POSIX file permissions' }),
                      path: z
                        .string()
                        .meta({
                          description: 'The absolute path of the file or Serverless Function',
                        }),
                      size: z
                        .number()
                        .meta({ description: 'The size of the file in bytes' })
                        .exactOptional(),
                      type: z
                        .enum(['lambda', 'file', 'edge'])
                        .meta({ description: 'The type of the output' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'A list of outputs for the Build that can be either Serverless Functions or static files',
                    }),
                )
                .meta({
                  description:
                    'A list of outputs for the Build that can be either Serverless Functions or static files',
                }),
              readyState: z
                .enum([
                  'BUILDING',
                  'ERROR',
                  'INITIALIZING',
                  'QUEUED',
                  'READY',
                  'CANCELED',
                  'UPLOADING',
                  'DEPLOYING',
                  'ARCHIVED',
                ])
                .meta({
                  description:
                    'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                  examples: ['READY'],
                }),
              readyStateAt: z
                .number()
                .meta({
                  description: 'The time at which the Build state was last modified',
                  examples: [1567024758130],
                })
                .exactOptional(),
              scheduledAt: z
                .number()
                .nullable()
                .meta({
                  description: 'The time at which the Build was scheduled to be built',
                  examples: [1567024756543],
                })
                .exactOptional(),
              use: z
                .string()
                .meta({
                  description: 'The Runtime the Build used to generate the output',
                  examples: ['@vercel/node'],
                })
                .exactOptional(),
            })
            .meta({ description: 'An object representing a Build on Vercel' }),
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
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the deployment.',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        alias: z
          .array(z.string())
          .meta({
            description:
              'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
            examples: [[]],
          }),
        aliasAssigned: z
          .boolean()
          .meta({
            description:
              'A boolean that will be true when the aliases from the alias property were assigned successfully',
            examples: [true],
          }),
        aliasAssignedAt: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
        aliasError: z
          .object({ code: z.string(), message: z.string() })
          .nullable()
          .meta({
            description:
              'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
            examples: [null],
          })
          .exactOptional(),
        aliasFinal: z.string().nullable().exactOptional(),
        aliasWarning: z
          .object({
            action: z.string().exactOptional(),
            code: z.string(),
            link: z.string().exactOptional(),
            message: z.string(),
          })
          .nullable()
          .exactOptional(),
        automaticAliases: z.array(z.string()).exactOptional(),
        bootedAt: z.number(),
        build: z.object({
          env: z
            .array(z.string())
            .meta({
              description:
                'The keys of the environment variables that were assigned during the build phase.',
              examples: [['MY_ENV_VAR']],
            }),
        }),
        buildErrorAt: z.number().exactOptional(),
        buildingAt: z.number(),
        builds: z
          .array(
            z.object({
              config: z
                .record(
                  z.string(),
                  z
                    .string()
                    .meta({
                      description: "An object containing the deployment's metadata",
                      examples: [{ foo: 'bar' }],
                    }),
                )
                .meta({
                  description: "An object containing the deployment's metadata",
                  examples: [{ foo: 'bar' }],
                })
                .exactOptional(),
              src: z.string().exactOptional(),
              use: z.string(),
            }),
          )
          .exactOptional(),
        canceledAt: z.number().exactOptional(),
        checksConclusion: z.enum(['succeeded', 'failed', 'skipped', 'canceled']).exactOptional(),
        checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
        createdAt: z
          .number()
          .meta({
            description:
              'A number containing the date when the deployment was created in milliseconds',
            examples: [1540257589405],
          }),
        createdIn: z
          .string()
          .meta({
            description: 'The region where the deployment was first created',
            examples: ['sfo1'],
          }),
        creator: z
          .object({
            uid: z
              .string()
              .meta({
                description: 'The ID of the user that created the deployment',
                examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
              }),
            username: z
              .string()
              .meta({
                description: 'The username of the user that created the deployment',
                examples: ['john-doe'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Information about the deployment creator' }),
        env: z
          .array(z.string())
          .meta({
            description: 'The keys of the environment variables that were assigned during runtime',
            examples: [['MY_SECRET']],
          }),
        errorCode: z.string().exactOptional(),
        errorLink: z.string().exactOptional(),
        errorMessage: z.string().nullable().exactOptional(),
        errorStep: z.string().exactOptional(),
        functions: z
          .record(
            z.string(),
            z
              .object({
                excludeFiles: z.string().exactOptional(),
                includeFiles: z.string().exactOptional(),
                maxDuration: z.number().exactOptional(),
                memory: z.number().exactOptional(),
                runtime: z.string().exactOptional(),
              })
              .meta({
                description: 'An object used to configure your Serverless Functions',
                examples: [{ 'api/test.js': { memory: 3008 } }],
              }),
          )
          .nullable()
          .meta({
            description: 'An object used to configure your Serverless Functions',
            examples: [{ 'api/test.js': { memory: 3008 } }],
          })
          .exactOptional(),
        gitRepo: z
          .xor([
            z.object({
              defaultBranch: z.string(),
              name: z.string(),
              namespace: z.string(),
              ownerType: z.enum(['user', 'team']),
              path: z.string(),
              private: z.boolean(),
              projectId: z.number(),
              type: z.literal('gitlab'),
              url: z.string(),
            }),
            z.object({
              defaultBranch: z.string(),
              name: z.string(),
              org: z.string(),
              ownerType: z.enum(['user', 'team']),
              path: z.string(),
              private: z.boolean(),
              repo: z.string(),
              repoId: z.number(),
              repoOwnerId: z.string(),
              type: z.literal('github'),
            }),
            z.object({
              defaultBranch: z.string(),
              name: z.string(),
              owner: z.string(),
              ownerType: z.enum(['user', 'team']),
              path: z.string(),
              private: z.boolean(),
              repoUuid: z.string(),
              slug: z.string(),
              type: z.literal('bitbucket'),
              workspaceUuid: z.string(),
            }),
          ])
          .nullable()
          .exactOptional(),
        gitSource: z
          .xor([
            z.object({
              prId: z.number().nullable().exactOptional(),
              ref: z.string().nullable().exactOptional(),
              repoId: z.xor([z.string(), z.number()]),
              sha: z.string().exactOptional(),
              type: z.literal('github'),
            }),
            z.object({
              org: z.string(),
              prId: z.number().nullable().exactOptional(),
              ref: z.string().nullable().exactOptional(),
              repo: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('github'),
            }),
            z.object({
              prId: z.number().nullable().exactOptional(),
              projectId: z.xor([z.string(), z.number()]),
              ref: z.string().nullable().exactOptional(),
              sha: z.string().exactOptional(),
              type: z.literal('gitlab'),
            }),
            z.object({
              prId: z.number().nullable().exactOptional(),
              ref: z.string().nullable().exactOptional(),
              repoUuid: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('bitbucket'),
              workspaceUuid: z.string().exactOptional(),
            }),
            z.object({
              owner: z.string(),
              prId: z.number().nullable().exactOptional(),
              ref: z.string().nullable().exactOptional(),
              sha: z.string().exactOptional(),
              slug: z.string(),
              type: z.literal('bitbucket'),
            }),
            z.object({
              gitUrl: z.string(),
              ref: z.string(),
              sha: z.string(),
              type: z.literal('custom'),
            }),
            z.object({
              org: z.string().exactOptional(),
              ref: z.string(),
              repo: z.string().exactOptional(),
              repoId: z.number(),
              sha: z.string(),
              type: z.literal('github'),
            }),
            z.object({
              projectId: z.number(),
              ref: z.string(),
              sha: z.string(),
              type: z.literal('gitlab'),
            }),
            z.object({
              owner: z.string().exactOptional(),
              ref: z.string(),
              repoUuid: z.string(),
              sha: z.string(),
              slug: z.string().exactOptional(),
              type: z.literal('bitbucket'),
              workspaceUuid: z.string(),
            }),
          ])
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'A string holding the unique ID of the deployment',
            examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
          }),
        inspectorUrl: z
          .string()
          .nullable()
          .meta({
            description: 'Vercel URL to inspect the deployment.',
            examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
          }),
        isInConcurrentBuildsQueue: z
          .boolean()
          .meta({
            description:
              'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
            examples: [false],
          }),
        lambdas: z
          .array(
            z.object({
              createdAt: z.number().exactOptional(),
              entrypoint: z.string().nullable().exactOptional(),
              id: z.string(),
              output: z.array(z.object({ functionName: z.string(), path: z.string() })),
              readyState: z.enum(['INITIALIZING', 'BUILDING', 'READY', 'ERROR']).exactOptional(),
              readyStateAt: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
        meta: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              }),
          )
          .meta({
            description: "An object containing the deployment's metadata",
            examples: [{ foo: 'bar' }],
          }),
        monorepoManager: z
          .string()
          .nullable()
          .meta({
            description: 'An monorepo manager that was used for the deployment',
            examples: ['turbo'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the project associated with the deployment at the time that the deployment was created',
            examples: ['my-project'],
          }),
        ownerId: z
          .string()
          .meta({
            description: 'The unique ID of the user or team the deployment belongs to',
            examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
          }),
        plan: z
          .enum(['hobby', 'enterprise', 'pro', 'oss'])
          .meta({
            description: 'The pricing plan the deployment was made under',
            examples: ['pro'],
          }),
        previewCommentsEnabled: z
          .boolean()
          .meta({
            description: 'Whether or not preview comments are enabled for the deployment',
            examples: [false],
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'The ID of the project the deployment is associated with',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        public: z
          .boolean()
          .meta({
            description:
              'A boolean representing if the deployment is public or not. By default this is `false`',
            examples: [false],
          }),
        readyState: z
          .enum(['INITIALIZING', 'BUILDING', 'READY', 'ERROR', 'QUEUED', 'CANCELED'])
          .meta({
            description:
              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
            examples: ['READY'],
          }),
        regions: z
          .array(z.string())
          .meta({ description: 'The regions the deployment exists in', examples: [['sfo1']] }),
        routes: z
          .array(
            z.xor([
              z
                .object({
                  caseSensitive: z.boolean().exactOptional(),
                  check: z.boolean().exactOptional(),
                  continue: z.boolean().exactOptional(),
                  dest: z.string().exactOptional(),
                  has: z
                    .array(
                      z.xor([
                        z.object({ type: z.literal('host'), value: z.string() }),
                        z.object({
                          key: z.string(),
                          type: z.enum(['header', 'cookie', 'query']),
                          value: z.string().exactOptional(),
                        }),
                      ]),
                    )
                    .exactOptional(),
                  headers: z.record(z.string(), z.string()).exactOptional(),
                  important: z.boolean().exactOptional(),
                  locale: z
                    .object({
                      cookie: z.string().exactOptional(),
                      redirect: z
                        .record(z.string(), z.string())
                        .meta({
                          description: 'Construct a type with a set of properties K of type T',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  methods: z.array(z.string()).exactOptional(),
                  middleware: z
                    .number()
                    .meta({
                      description:
                        'A middleware index in the `middleware` key under the build result',
                    })
                    .exactOptional(),
                  middlewarePath: z
                    .string()
                    .meta({
                      description:
                        'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                    })
                    .exactOptional(),
                  middlewareRawSrc: z
                    .array(z.string())
                    .meta({ description: 'The original middleware matchers.' })
                    .exactOptional(),
                  missing: z
                    .array(
                      z.xor([
                        z.object({ type: z.literal('host'), value: z.string() }),
                        z.object({
                          key: z.string(),
                          type: z.enum(['header', 'cookie', 'query']),
                          value: z.string().exactOptional(),
                        }),
                      ]),
                    )
                    .exactOptional(),
                  override: z.boolean().exactOptional(),
                  src: z.string(),
                  status: z.number().exactOptional(),
                })
                .meta({
                  description:
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                }),
              z
                .object({
                  dest: z.string().exactOptional(),
                  handle: z.enum(['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource']),
                  src: z.string().exactOptional(),
                  status: z.number().exactOptional(),
                })
                .meta({
                  description:
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                }),
              z
                .object({ continue: z.boolean(), middleware: z.literal(0), src: z.string() })
                .meta({
                  description:
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                }),
            ]),
          )
          .nullable()
          .meta({
            description:
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
          }),
        source: z
          .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
          .meta({ description: 'Where was the deployment created from', examples: ['cli'] })
          .exactOptional(),
        target: z
          .enum(['staging', 'production'])
          .nullable()
          .meta({
            description:
              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
            examples: [null],
          })
          .exactOptional(),
        team: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the team owner',
                examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
              }),
            name: z
              .string()
              .meta({ description: 'The name of the team owner', examples: ['FSociety'] }),
            slug: z
              .string()
              .meta({ description: 'The slug of the team owner', examples: ['fsociety'] }),
          })
          .meta({ description: 'The team that owns the deployment if any' })
          .exactOptional(),
        type: z.literal('LAMBDAS'),
        url: z
          .string()
          .meta({
            description: 'A string with the unique URL of the deployment',
            examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
          }),
        userAliases: z
          .array(z.string())
          .meta({
            description:
              'An array of domains that were provided by the user when creating the Deployment.',
            examples: [['sub1.example.com', 'sub2.example.com']],
          })
          .exactOptional(),
        version: z
          .literal(2)
          .meta({
            description: 'The platform version that was used to create the deployment.',
            examples: [2],
          }),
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
      z.object({
        forceNew: z
          .enum(['0', '1'])
          .meta({
            description: 'Forces a new deployment even if there is a previous similar deployment',
          })
          .exactOptional(),
        skipAutoDetectionConfirmation: z
          .enum(['0', '1'])
          .meta({
            description:
              'Allows to skip framework detection so the API would not fail to ask for confirmation',
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
        $schema: z
          .string()
          .meta({
            description:
              'Ignored. Can be set to get completions, validations and documentation in some editors.',
            examples: [['https://openapi.vercel.sh/vercel.json']],
          })
          .exactOptional(),
        alias: z
          .array(z.string().max(253))
          .max(50)
          .meta({
            description:
              'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
            examples: [['example.vercel.app']],
          })
          .exactOptional(),
        build: z
          .strictObject({
            env: z
              .record(z.string(), z.string().max(65536))
              .meta({
                description:
                  "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
                examples: [{ A_SECRET: '@a-secret' }],
                deprecated: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object containing another object with information to be passed to the Build Process',
            deprecated: true,
          })
          .exactOptional(),
        buildCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        builds: z
          .array(
            z.strictObject({
              config: z
                .object({})
                .meta({
                  description:
                    'Optionally, an object including arbitrary metadata to be passed to the Builder',
                })
                .exactOptional(),
              src: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                })
                .exactOptional(),
              use: z
                .string()
                .max(256)
                .meta({
                  description:
                    'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                }),
            }),
          )
          .min(0)
          .max(128)
          .meta({
            description: 'A list of build descriptions whose src references valid source files.',
            deprecated: true,
          })
          .exactOptional(),
        cleanUrls: z
          .boolean()
          .meta({
            description:
              'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
          })
          .exactOptional(),
        crons: z
          .array(
            z.object({ path: z.string().regex(/^\/.*/).max(512), schedule: z.string().max(256) }),
          )
          .max(20)
          .meta({
            description: 'An array of cron jobs that should be created for production Deployments.',
          })
          .exactOptional(),
        deploymentId: z
          .string()
          .meta({ description: 'An deployment id for an existing deployment to redeploy' })
          .exactOptional(),
        devCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        env: z
          .record(z.string(), z.string().max(65536))
          .meta({
            description:
              "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
            examples: [{ A_SECRET: '@a-secret' }],
            deprecated: true,
          })
          .exactOptional(),
        files: z
          .array(
            z.xor([
              z
                .strictObject({
                  data: z
                    .string()
                    .meta({
                      description:
                        'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                    }),
                  encoding: z
                    .enum(['base64', 'utf-8'])
                    .meta({
                      description:
                        'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                    })
                    .exactOptional(),
                  file: z
                    .string()
                    .meta({
                      description: 'The file name including the whole path',
                      examples: ['folder/file.js'],
                    }),
                })
                .meta({
                  description: 'Used in the case you want to inline a file inside the request',
                }),
              z
                .strictObject({
                  file: z
                    .string()
                    .meta({
                      description: 'The file path relative to the project root',
                      examples: ['folder/file.js'],
                    }),
                  sha: z
                    .string()
                    .meta({
                      description:
                        'The file contents hashed with SHA1, used to check the integrity',
                    })
                    .exactOptional(),
                  size: z.int().meta({ description: 'The file size in bytes' }).exactOptional(),
                })
                .meta({
                  description:
                    'Used in the case you want to reference a file that was already uploaded',
                }),
            ]),
          )
          .meta({ description: 'A list of objects with the files to be deployed' })
          .exactOptional(),
        framework: z
          .enum([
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
          ])
          .nullable()
          .meta({
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          })
          .exactOptional(),
        functions: z
          .record(
            z.string(),
            z.strictObject({
              excludeFiles: z
                .string()
                .max(256)
                .meta({
                  description:
                    'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                })
                .exactOptional(),
              includeFiles: z
                .string()
                .max(256)
                .meta({
                  description:
                    'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                })
                .exactOptional(),
              maxDuration: z
                .number()
                .min(1)
                .max(900)
                .meta({
                  description:
                    'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                })
                .exactOptional(),
              memory: z
                .number()
                .min(128)
                .max(3008)
                .meta({
                  description:
                    'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                })
                .exactOptional(),
              runtime: z
                .string()
                .max(256)
                .meta({ description: 'The npm package name of a Runtime, including its version' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
            examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }],
          })
          .exactOptional(),
        git: z
          .object({
            deploymentEnabled: z
              .xor([z.boolean(), z.record(z.string(), z.boolean())])
              .meta({
                description:
                  'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
                examples: [{ main: false }],
              })
              .exactOptional(),
          })
          .exactOptional(),
        gitMetadata: z
          .strictObject({
            commitAuthorName: z
              .string()
              .meta({ description: 'The name of the author of the commit', examples: ['kyliau'] })
              .exactOptional(),
            commitMessage: z
              .string()
              .meta({
                description: 'The commit message',
                examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
              })
              .exactOptional(),
            commitRef: z
              .string()
              .meta({ description: 'The branch on which the commit was made', examples: ['main'] })
              .exactOptional(),
            commitSha: z
              .string()
              .meta({
                description: 'The hash of the commit',
                examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'],
              })
              .exactOptional(),
            dirty: z
              .boolean()
              .meta({
                description:
                  'Whether or not there have been modifications to the working tree since the latest commit',
                examples: [true],
              })
              .exactOptional(),
            remoteUrl: z
              .string()
              .meta({
                description: "The git repository's remote origin url",
                examples: ['https://github.com/vercel/next.js'],
              }),
          })
          .meta({ description: 'Populates initial git metadata for different git providers.' })
          .exactOptional(),
        gitSource: z
          .union([
            z.object({
              ref: z.string(),
              repoId: z.xor([z.number(), z.string()]),
              sha: z.string().exactOptional(),
              type: z.literal('github'),
            }),
            z.object({
              org: z.string(),
              ref: z.string(),
              repo: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('github'),
            }),
            z.object({
              projectId: z.xor([z.number(), z.string()]),
              ref: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('gitlab'),
            }),
            z.object({
              ref: z.string(),
              repoUuid: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('bitbucket'),
              workspaceUuid: z.string().exactOptional(),
            }),
            z.object({
              owner: z.string(),
              ref: z.string(),
              sha: z.string().exactOptional(),
              slug: z.string(),
              type: z.literal('bitbucket'),
            }),
          ])
          .meta({
            description:
              'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
          })
          .exactOptional(),
        headers: z
          .array(
            z.strictObject({
              has: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              headers: z
                .array(z.strictObject({ key: z.string().max(4096), value: z.string().max(4096) }))
                .max(1024)
                .meta({
                  description: 'An array of key/value pairs representing each response header.',
                }),
              missing: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              source: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A pattern that matches each incoming pathname (excluding querystring)',
                }),
            }),
          )
          .max(1024)
          .meta({ description: 'A list of header definitions.' })
          .exactOptional(),
        ignoreCommand: z.string().max(256).nullable().exactOptional(),
        installCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        meta: z
          .record(z.string(), z.string().max(65536))
          .meta({
            description:
              "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
            examples: [{ foo: 'bar' }],
          })
          .exactOptional(),
        monorepoManager: z
          .string()
          .nullable()
          .meta({
            description:
              'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A string with the project name used in the deployment URL',
            examples: ['my-instant-deployment'],
          }),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description:
              'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
            examples: ['my-deployment-project'],
          })
          .exactOptional(),
        projectSettings: z
          .strictObject({
            buildCommand: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The build command for this project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            commandForIgnoringBuildStep: z.string().max(256).nullable().exactOptional(),
            devCommand: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The dev command for this project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            framework: z
              .enum([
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
              ])
              .nullable()
              .meta({
                description:
                  'The framework that is being used for this project. When `null` is used no framework is selected',
              })
              .exactOptional(),
            installCommand: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The install command for this project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            outputDirectory: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The output directory of the project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            rootDirectory: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
              })
              .exactOptional(),
            serverlessFunctionRegion: z
              .string()
              .max(4)
              .nullable()
              .meta({ description: 'The region to deploy Serverless Functions in this project' })
              .exactOptional(),
            skipGitConnectDuringLink: z
              .boolean()
              .meta({
                description:
                  'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                deprecated: true,
              })
              .exactOptional(),
            sourceFilesOutsideRootDirectory: z
              .boolean()
              .meta({
                description:
                  'Indicates if there are source files outside of the root directory, typically used for monorepos',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
          })
          .exactOptional(),
        public: z
          .boolean()
          .meta({ description: "Whether a deployment's source and logs are available publicly" })
          .exactOptional(),
        redirects: z
          .array(
            z.strictObject({
              destination: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A location destination defined as an absolute pathname or external URL.',
                }),
              has: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              missing: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              permanent: z
                .boolean()
                .meta({
                  description:
                    'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                })
                .exactOptional(),
              source: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A pattern that matches each incoming pathname (excluding querystring).',
                }),
            }),
          )
          .max(1024)
          .meta({ description: 'A list of redirect definitions.' })
          .exactOptional(),
        regions: z
          .array(z.string().max(256))
          .min(1)
          .max(1000)
          .meta({
            description:
              "An array of the regions the deployment's Serverless Functions should be deployed to",
            examples: [['sfo', 'bru']],
          })
          .exactOptional(),
        rewrites: z
          .array(
            z.strictObject({
              destination: z
                .string()
                .max(4096)
                .meta({
                  description: 'An absolute pathname to an existing resource or an external URL.',
                }),
              has: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              missing: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              source: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A pattern that matches each incoming pathname (excluding querystring).',
                }),
            }),
          )
          .max(1024)
          .meta({ description: 'A list of rewrite definitions.' })
          .exactOptional(),
        routes: z
          .array(
            z.union([
              z.strictObject({
                caseSensitive: z.boolean().exactOptional(),
                check: z.boolean().exactOptional(),
                continue: z.boolean().exactOptional(),
                dest: z.string().max(4096).exactOptional(),
                has: z
                  .array(
                    z.union([
                      z.strictObject({
                        type: z
                          .literal('host')
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          }),
                      }),
                      z.strictObject({
                        key: z
                          .string()
                          .max(4096)
                          .meta({
                            description: 'The name of the element contained in the particular type',
                          }),
                        type: z
                          .enum(['header', 'cookie', 'query'])
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          })
                          .exactOptional(),
                      }),
                    ]),
                  )
                  .max(16)
                  .meta({ description: 'An array of requirements that are needed to match' })
                  .exactOptional(),
                headers: z.record(z.string(), z.string().max(4096)).exactOptional(),
                important: z.boolean().exactOptional(),
                locale: z
                  .strictObject({
                    cookie: z.string().max(4096).exactOptional(),
                    default: z.string().max(4096).exactOptional(),
                    path: z.string().max(4096).exactOptional(),
                    redirect: z.record(z.string(), z.string().max(4096)).exactOptional(),
                    value: z.string().max(4096).exactOptional(),
                  })
                  .refine((val) => Object.keys(val).length >= 1)
                  .exactOptional(),
                methods: z.array(z.string().max(32)).max(10).exactOptional(),
                middleware: z.number().exactOptional(),
                middlewarePath: z.string().exactOptional(),
                middlewareRawSrc: z.array(z.string()).exactOptional(),
                missing: z
                  .array(
                    z.union([
                      z.strictObject({
                        type: z
                          .literal('host')
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          }),
                      }),
                      z.strictObject({
                        key: z
                          .string()
                          .max(4096)
                          .meta({
                            description: 'The name of the element contained in the particular type',
                          }),
                        type: z
                          .enum(['header', 'cookie', 'query'])
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          })
                          .exactOptional(),
                      }),
                    ]),
                  )
                  .max(16)
                  .meta({ description: 'An array of requirements that are needed to match' })
                  .exactOptional(),
                override: z.boolean().exactOptional(),
                src: z.string().max(4096),
                status: z.int().min(100).max(999).exactOptional(),
                user: z.boolean().exactOptional(),
              }),
              z.strictObject({
                handle: z.enum(['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite']),
              }),
            ]),
          )
          .max(1024)
          .meta({
            description:
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
            deprecated: true,
          })
          .exactOptional(),
        target: z
          .enum(['staging', 'production'])
          .meta({
            description:
              'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
          })
          .exactOptional(),
        trailingSlash: z
          .boolean()
          .meta({
            description:
              'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
          })
          .exactOptional(),
        withLatestCommit: z
          .boolean()
          .meta({
            description:
              "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          alias: z
            .array(z.string())
            .meta({
              description:
                'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
              examples: [[]],
            }),
          aliasAssigned: z
            .boolean()
            .meta({
              description:
                'A boolean that will be true when the aliases from the alias property were assigned successfully',
              examples: [true],
            }),
          aliasAssignedAt: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
          aliasError: z
            .object({ code: z.string(), message: z.string() })
            .nullable()
            .meta({
              description:
                'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
              examples: [null],
            })
            .exactOptional(),
          aliasFinal: z.string().nullable().exactOptional(),
          aliasWarning: z
            .object({
              action: z.string().exactOptional(),
              code: z.string(),
              link: z.string().exactOptional(),
              message: z.string(),
            })
            .nullable()
            .exactOptional(),
          automaticAliases: z.array(z.string()).exactOptional(),
          bootedAt: z.number(),
          build: z.object({
            env: z
              .array(z.string())
              .meta({
                description:
                  'The keys of the environment variables that were assigned during the build phase.',
                examples: [['MY_ENV_VAR']],
              }),
          }),
          buildErrorAt: z.number().exactOptional(),
          buildingAt: z.number(),
          builds: z.array(z.object({})).exactOptional(),
          canceledAt: z.number().exactOptional(),
          checksConclusion: z.enum(['succeeded', 'failed', 'skipped', 'canceled']).exactOptional(),
          checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
          createdAt: z
            .number()
            .meta({
              description:
                'A number containing the date when the deployment was created in milliseconds',
              examples: [1540257589405],
            }),
          createdIn: z
            .string()
            .meta({
              description: 'The region where the deployment was first created',
              examples: ['sfo1'],
            }),
          creator: z
            .object({
              uid: z
                .string()
                .meta({
                  description: 'The ID of the user that created the deployment',
                  examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                }),
              username: z
                .string()
                .meta({
                  description: 'The username of the user that created the deployment',
                  examples: ['john-doe'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Information about the deployment creator' }),
          env: z
            .array(z.string())
            .meta({
              description:
                'The keys of the environment variables that were assigned during runtime',
              examples: [['MY_SECRET']],
            }),
          errorCode: z.string().exactOptional(),
          errorLink: z.string().exactOptional(),
          errorMessage: z.string().nullable().exactOptional(),
          errorStep: z.string().exactOptional(),
          functions: z
            .record(
              z.string(),
              z
                .object({
                  excludeFiles: z.string().exactOptional(),
                  includeFiles: z.string().exactOptional(),
                  maxDuration: z.number().exactOptional(),
                  memory: z.number().exactOptional(),
                  runtime: z.string().exactOptional(),
                })
                .meta({
                  description: 'An object used to configure your Serverless Functions',
                  examples: [{ 'api/test.js': { memory: 3008 } }],
                }),
            )
            .nullable()
            .meta({
              description: 'An object used to configure your Serverless Functions',
              examples: [{ 'api/test.js': { memory: 3008 } }],
            })
            .exactOptional(),
          gitRepo: z
            .xor([
              z.object({
                defaultBranch: z.string(),
                name: z.string(),
                namespace: z.string(),
                ownerType: z.enum(['team', 'user']),
                path: z.string(),
                private: z.boolean(),
                projectId: z.number(),
                type: z.literal('gitlab'),
                url: z.string(),
              }),
              z.object({
                defaultBranch: z.string(),
                name: z.string(),
                org: z.string(),
                ownerType: z.enum(['team', 'user']),
                path: z.string(),
                private: z.boolean(),
                repo: z.string(),
                repoId: z.number(),
                repoOwnerId: z.string(),
                type: z.literal('github'),
              }),
              z.object({
                defaultBranch: z.string(),
                name: z.string(),
                owner: z.string(),
                ownerType: z.enum(['team', 'user']),
                path: z.string(),
                private: z.boolean(),
                repoUuid: z.string(),
                slug: z.string(),
                type: z.literal('bitbucket'),
                workspaceUuid: z.string(),
              }),
            ])
            .nullable()
            .exactOptional(),
          gitSource: z
            .xor([
              z.object({
                prId: z.number().nullable().exactOptional(),
                ref: z.string().nullable().exactOptional(),
                repoId: z.xor([z.string(), z.number()]),
                sha: z.string().exactOptional(),
                type: z.literal('github'),
              }),
              z.object({
                org: z.string(),
                prId: z.number().nullable().exactOptional(),
                ref: z.string().nullable().exactOptional(),
                repo: z.string(),
                sha: z.string().exactOptional(),
                type: z.literal('github'),
              }),
              z.object({
                prId: z.number().nullable().exactOptional(),
                projectId: z.xor([z.string(), z.number()]),
                ref: z.string().nullable().exactOptional(),
                sha: z.string().exactOptional(),
                type: z.literal('gitlab'),
              }),
              z.object({
                prId: z.number().nullable().exactOptional(),
                ref: z.string().nullable().exactOptional(),
                repoUuid: z.string(),
                sha: z.string().exactOptional(),
                type: z.literal('bitbucket'),
                workspaceUuid: z.string().exactOptional(),
              }),
              z.object({
                owner: z.string(),
                prId: z.number().nullable().exactOptional(),
                ref: z.string().nullable().exactOptional(),
                sha: z.string().exactOptional(),
                slug: z.string(),
                type: z.literal('bitbucket'),
              }),
              z.object({
                gitUrl: z.string(),
                ref: z.string(),
                sha: z.string(),
                type: z.literal('custom'),
              }),
              z.object({
                org: z.string().exactOptional(),
                ref: z.string(),
                repo: z.string().exactOptional(),
                repoId: z.number(),
                sha: z.string(),
                type: z.literal('github'),
              }),
              z.object({
                projectId: z.number(),
                ref: z.string(),
                sha: z.string(),
                type: z.literal('gitlab'),
              }),
              z.object({
                owner: z.string().exactOptional(),
                ref: z.string(),
                repoUuid: z.string(),
                sha: z.string(),
                slug: z.string().exactOptional(),
                type: z.literal('bitbucket'),
                workspaceUuid: z.string(),
              }),
            ])
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'A string holding the unique ID of the deployment',
              examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
            }),
          inspectorUrl: z
            .string()
            .nullable()
            .meta({
              description: 'Vercel URL to inspect the deployment.',
              examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
            }),
          isInConcurrentBuildsQueue: z
            .boolean()
            .meta({
              description:
                'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
              examples: [false],
            }),
          lambdas: z
            .array(
              z.object({
                createdAt: z.number().exactOptional(),
                entrypoint: z.string().nullable().exactOptional(),
                id: z.string(),
                output: z.array(z.object({ functionName: z.string(), path: z.string() })),
                readyState: z.enum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY']).exactOptional(),
                readyStateAt: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
          meta: z
            .record(
              z.string(),
              z
                .string()
                .meta({
                  description: "An object containing the deployment's metadata",
                  examples: [{ foo: 'bar' }],
                }),
            )
            .meta({
              description: "An object containing the deployment's metadata",
              examples: [{ foo: 'bar' }],
            }),
          monorepoManager: z
            .string()
            .nullable()
            .meta({
              description: 'An monorepo manager that was used for the deployment',
              examples: ['turbo'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The name of the project associated with the deployment at the time that the deployment was created',
              examples: ['my-project'],
            }),
          ownerId: z
            .string()
            .meta({
              description: 'The unique ID of the user or team the deployment belongs to',
              examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
            }),
          plan: z
            .enum(['hobby', 'enterprise', 'pro', 'oss'])
            .meta({
              description: 'The pricing plan the deployment was made under',
              examples: ['pro'],
            }),
          previewCommentsEnabled: z
            .boolean()
            .meta({
              description: 'Whether or not preview comments are enabled for the deployment',
              examples: [false],
            })
            .exactOptional(),
          projectId: z
            .string()
            .meta({
              description: 'The ID of the project the deployment is associated with',
              examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
            }),
          public: z
            .boolean()
            .meta({
              description:
                'A boolean representing if the deployment is public or not. By default this is `false`',
              examples: [false],
            }),
          readyState: z
            .enum(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'])
            .meta({
              description:
                'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
              examples: ['READY'],
            }),
          regions: z
            .array(z.string())
            .meta({ description: 'The regions the deployment exists in', examples: [['sfo1']] }),
          routes: z
            .array(
              z.xor([
                z
                  .object({
                    caseSensitive: z.boolean().exactOptional(),
                    check: z.boolean().exactOptional(),
                    continue: z.boolean().exactOptional(),
                    dest: z.string().exactOptional(),
                    has: z
                      .array(
                        z.xor([
                          z.object({ type: z.literal('host'), value: z.string() }),
                          z.object({
                            key: z.string(),
                            type: z.enum(['header', 'cookie', 'query']),
                            value: z.string().exactOptional(),
                          }),
                        ]),
                      )
                      .exactOptional(),
                    headers: z.record(z.string(), z.string()).exactOptional(),
                    important: z.boolean().exactOptional(),
                    locale: z
                      .object({
                        cookie: z.string().exactOptional(),
                        redirect: z
                          .record(z.string(), z.string())
                          .meta({
                            description: 'Construct a type with a set of properties K of type T',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    methods: z.array(z.string()).exactOptional(),
                    middleware: z
                      .number()
                      .meta({
                        description:
                          'A middleware index in the `middleware` key under the build result',
                      })
                      .exactOptional(),
                    middlewarePath: z
                      .string()
                      .meta({
                        description:
                          'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                      })
                      .exactOptional(),
                    middlewareRawSrc: z
                      .array(z.string())
                      .meta({ description: 'The original middleware matchers.' })
                      .exactOptional(),
                    missing: z
                      .array(
                        z.xor([
                          z.object({ type: z.literal('host'), value: z.string() }),
                          z.object({
                            key: z.string(),
                            type: z.enum(['header', 'cookie', 'query']),
                            value: z.string().exactOptional(),
                          }),
                        ]),
                      )
                      .exactOptional(),
                    override: z.boolean().exactOptional(),
                    src: z.string(),
                    status: z.number().exactOptional(),
                  })
                  .meta({
                    description:
                      'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                    examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                  }),
                z
                  .object({
                    dest: z.string().exactOptional(),
                    handle: z.enum(['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource']),
                    src: z.string().exactOptional(),
                    status: z.number().exactOptional(),
                  })
                  .meta({
                    description:
                      'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                    examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                  }),
                z
                  .object({ continue: z.boolean(), middleware: z.literal(0), src: z.string() })
                  .meta({
                    description:
                      'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                    examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                  }),
              ]),
            )
            .nullable()
            .meta({
              description:
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
            }),
          source: z
            .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
            .meta({ description: 'Where was the deployment created from', examples: ['cli'] })
            .exactOptional(),
          target: z
            .enum(['production', 'staging'])
            .nullable()
            .meta({
              description:
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
              examples: [null],
            })
            .exactOptional(),
          team: z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The ID of the team owner',
                  examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                }),
              name: z
                .string()
                .meta({ description: 'The name of the team owner', examples: ['FSociety'] }),
              slug: z
                .string()
                .meta({ description: 'The slug of the team owner', examples: ['fsociety'] }),
            })
            .meta({ description: 'The team that owns the deployment if any' })
            .exactOptional(),
          type: z.literal('LAMBDAS'),
          url: z
            .string()
            .meta({
              description: 'A string with the unique URL of the deployment',
              examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
            }),
          userAliases: z
            .array(z.string())
            .meta({
              description:
                'An array of domains that were provided by the user when creating the Deployment.',
              examples: [['sub1.example.com', 'sub2.example.com']],
            })
            .exactOptional(),
          version: z
            .literal(2)
            .meta({
              description: 'The platform version that was used to create the deployment.',
              examples: [2],
            }),
        })
        .meta({ description: 'The successfully created deployment' }),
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
      z.object({
        idOrUrl: z
          .string()
          .meta({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
          }),
        withGitRepoInfo: z
          .string()
          .meta({ description: 'Whether to add in gitRepo information.', examples: ['true'] })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z
          .object({
            alias: z
              .array(z.string())
              .meta({
                description:
                  'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                examples: [[]],
              }),
            aliasAssigned: z
              .boolean()
              .meta({
                description:
                  'A boolean that will be true when the aliases from the alias property were assigned successfully',
                examples: [true],
              }),
            aliasAssignedAt: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
            aliasError: z
              .object({ code: z.string(), message: z.string() })
              .nullable()
              .meta({
                description:
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                examples: [null],
              })
              .exactOptional(),
            aliasFinal: z.string().nullable().exactOptional(),
            aliasWarning: z
              .object({
                action: z.string().exactOptional(),
                code: z.string(),
                link: z.string().exactOptional(),
                message: z.string(),
              })
              .nullable()
              .exactOptional(),
            automaticAliases: z.array(z.string()).exactOptional(),
            bootedAt: z.number(),
            build: z.object({
              env: z
                .array(z.string())
                .meta({
                  description:
                    'The keys of the environment variables that were assigned during the build phase.',
                  examples: [['MY_ENV_VAR']],
                }),
            }),
            buildErrorAt: z.number().exactOptional(),
            buildingAt: z.number(),
            builds: z.array(z.object({})).exactOptional(),
            canceledAt: z.number().exactOptional(),
            checksConclusion: z
              .enum(['succeeded', 'failed', 'skipped', 'canceled'])
              .exactOptional(),
            checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
            createdAt: z
              .number()
              .meta({
                description:
                  'A number containing the date when the deployment was created in milliseconds',
                examples: [1540257589405],
              }),
            createdIn: z
              .string()
              .meta({
                description: 'The region where the deployment was first created',
                examples: ['sfo1'],
              }),
            creator: z
              .object({
                uid: z
                  .string()
                  .meta({
                    description: 'The ID of the user that created the deployment',
                    examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                  }),
                username: z
                  .string()
                  .meta({
                    description: 'The username of the user that created the deployment',
                    examples: ['john-doe'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Information about the deployment creator' }),
            env: z
              .array(z.string())
              .meta({
                description:
                  'The keys of the environment variables that were assigned during runtime',
                examples: [['MY_SECRET']],
              }),
            errorCode: z.string().exactOptional(),
            errorLink: z.string().exactOptional(),
            errorMessage: z.string().nullable().exactOptional(),
            errorStep: z.string().exactOptional(),
            functions: z
              .record(
                z.string(),
                z
                  .object({
                    excludeFiles: z.string().exactOptional(),
                    includeFiles: z.string().exactOptional(),
                    maxDuration: z.number().exactOptional(),
                    memory: z.number().exactOptional(),
                    runtime: z.string().exactOptional(),
                  })
                  .meta({
                    description: 'An object used to configure your Serverless Functions',
                    examples: [{ 'api/test.js': { memory: 3008 } }],
                  }),
              )
              .nullable()
              .meta({
                description: 'An object used to configure your Serverless Functions',
                examples: [{ 'api/test.js': { memory: 3008 } }],
              })
              .exactOptional(),
            gitRepo: z
              .xor([
                z.object({
                  defaultBranch: z.string(),
                  name: z.string(),
                  namespace: z.string(),
                  ownerType: z.enum(['team', 'user']),
                  path: z.string(),
                  private: z.boolean(),
                  projectId: z.number(),
                  type: z.literal('gitlab'),
                  url: z.string(),
                }),
                z.object({
                  defaultBranch: z.string(),
                  name: z.string(),
                  org: z.string(),
                  ownerType: z.enum(['team', 'user']),
                  path: z.string(),
                  private: z.boolean(),
                  repo: z.string(),
                  repoId: z.number(),
                  repoOwnerId: z.string(),
                  type: z.literal('github'),
                }),
                z.object({
                  defaultBranch: z.string(),
                  name: z.string(),
                  owner: z.string(),
                  ownerType: z.enum(['team', 'user']),
                  path: z.string(),
                  private: z.boolean(),
                  repoUuid: z.string(),
                  slug: z.string(),
                  type: z.literal('bitbucket'),
                  workspaceUuid: z.string(),
                }),
              ])
              .nullable()
              .exactOptional(),
            gitSource: z
              .xor([
                z.object({
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  repoId: z.xor([z.string(), z.number()]),
                  sha: z.string().exactOptional(),
                  type: z.literal('github'),
                }),
                z.object({
                  org: z.string(),
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  repo: z.string(),
                  sha: z.string().exactOptional(),
                  type: z.literal('github'),
                }),
                z.object({
                  prId: z.number().nullable().exactOptional(),
                  projectId: z.xor([z.string(), z.number()]),
                  ref: z.string().nullable().exactOptional(),
                  sha: z.string().exactOptional(),
                  type: z.literal('gitlab'),
                }),
                z.object({
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  repoUuid: z.string(),
                  sha: z.string().exactOptional(),
                  type: z.literal('bitbucket'),
                  workspaceUuid: z.string().exactOptional(),
                }),
                z.object({
                  owner: z.string(),
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  sha: z.string().exactOptional(),
                  slug: z.string(),
                  type: z.literal('bitbucket'),
                }),
                z.object({
                  gitUrl: z.string(),
                  ref: z.string(),
                  sha: z.string(),
                  type: z.literal('custom'),
                }),
                z.object({
                  org: z.string().exactOptional(),
                  ref: z.string(),
                  repo: z.string().exactOptional(),
                  repoId: z.number(),
                  sha: z.string(),
                  type: z.literal('github'),
                }),
                z.object({
                  projectId: z.number(),
                  ref: z.string(),
                  sha: z.string(),
                  type: z.literal('gitlab'),
                }),
                z.object({
                  owner: z.string().exactOptional(),
                  ref: z.string(),
                  repoUuid: z.string(),
                  sha: z.string(),
                  slug: z.string().exactOptional(),
                  type: z.literal('bitbucket'),
                  workspaceUuid: z.string(),
                }),
              ])
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'A string holding the unique ID of the deployment',
                examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
              }),
            inspectorUrl: z
              .string()
              .nullable()
              .meta({
                description: 'Vercel URL to inspect the deployment.',
                examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
              }),
            isInConcurrentBuildsQueue: z
              .boolean()
              .meta({
                description:
                  'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
                examples: [false],
              }),
            lambdas: z
              .array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  entrypoint: z.string().nullable().exactOptional(),
                  id: z.string(),
                  output: z.array(z.object({ functionName: z.string(), path: z.string() })),
                  readyState: z
                    .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])
                    .exactOptional(),
                  readyStateAt: z.number().exactOptional(),
                }),
              )
              .exactOptional(),
            meta: z
              .record(
                z.string(),
                z
                  .string()
                  .meta({
                    description: "An object containing the deployment's metadata",
                    examples: [{ foo: 'bar' }],
                  }),
              )
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              }),
            monorepoManager: z
              .string()
              .nullable()
              .meta({
                description: 'An monorepo manager that was used for the deployment',
                examples: ['turbo'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The name of the project associated with the deployment at the time that the deployment was created',
                examples: ['my-project'],
              }),
            ownerId: z
              .string()
              .meta({
                description: 'The unique ID of the user or team the deployment belongs to',
                examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
              }),
            plan: z
              .enum(['hobby', 'enterprise', 'pro', 'oss'])
              .meta({
                description: 'The pricing plan the deployment was made under',
                examples: ['pro'],
              }),
            previewCommentsEnabled: z
              .boolean()
              .meta({
                description: 'Whether or not preview comments are enabled for the deployment',
                examples: [false],
              })
              .exactOptional(),
            projectId: z
              .string()
              .meta({
                description: 'The ID of the project the deployment is associated with',
                examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
              }),
            public: z
              .boolean()
              .meta({
                description:
                  'A boolean representing if the deployment is public or not. By default this is `false`',
                examples: [false],
              }),
            readyState: z
              .enum(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'])
              .meta({
                description:
                  'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                examples: ['READY'],
              }),
            regions: z
              .array(z.string())
              .meta({ description: 'The regions the deployment exists in', examples: [['sfo1']] }),
            routes: z
              .array(
                z.xor([
                  z
                    .object({
                      caseSensitive: z.boolean().exactOptional(),
                      check: z.boolean().exactOptional(),
                      continue: z.boolean().exactOptional(),
                      dest: z.string().exactOptional(),
                      has: z
                        .array(
                          z.xor([
                            z.object({ type: z.literal('host'), value: z.string() }),
                            z.object({
                              key: z.string(),
                              type: z.enum(['header', 'cookie', 'query']),
                              value: z.string().exactOptional(),
                            }),
                          ]),
                        )
                        .exactOptional(),
                      headers: z.record(z.string(), z.string()).exactOptional(),
                      important: z.boolean().exactOptional(),
                      locale: z
                        .object({
                          cookie: z.string().exactOptional(),
                          redirect: z
                            .record(z.string(), z.string())
                            .meta({
                              description: 'Construct a type with a set of properties K of type T',
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      methods: z.array(z.string()).exactOptional(),
                      middleware: z
                        .number()
                        .meta({
                          description:
                            'A middleware index in the `middleware` key under the build result',
                        })
                        .exactOptional(),
                      middlewarePath: z
                        .string()
                        .meta({
                          description:
                            'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                        })
                        .exactOptional(),
                      middlewareRawSrc: z
                        .array(z.string())
                        .meta({ description: 'The original middleware matchers.' })
                        .exactOptional(),
                      missing: z
                        .array(
                          z.xor([
                            z.object({ type: z.literal('host'), value: z.string() }),
                            z.object({
                              key: z.string(),
                              type: z.enum(['header', 'cookie', 'query']),
                              value: z.string().exactOptional(),
                            }),
                          ]),
                        )
                        .exactOptional(),
                      override: z.boolean().exactOptional(),
                      src: z.string(),
                      status: z.number().exactOptional(),
                    })
                    .meta({
                      description:
                        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                      examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                    }),
                  z
                    .object({
                      dest: z.string().exactOptional(),
                      handle: z.enum(['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource']),
                      src: z.string().exactOptional(),
                      status: z.number().exactOptional(),
                    })
                    .meta({
                      description:
                        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                      examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                    }),
                  z
                    .object({ continue: z.boolean(), middleware: z.literal(0), src: z.string() })
                    .meta({
                      description:
                        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                      examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                    }),
                ]),
              )
              .nullable()
              .meta({
                description:
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
              }),
            source: z
              .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
              .meta({ description: 'Where was the deployment created from', examples: ['cli'] })
              .exactOptional(),
            target: z
              .enum(['production', 'staging'])
              .nullable()
              .meta({
                description:
                  'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                examples: [null],
              })
              .exactOptional(),
            team: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The ID of the team owner',
                    examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                  }),
                name: z
                  .string()
                  .meta({ description: 'The name of the team owner', examples: ['FSociety'] }),
                slug: z
                  .string()
                  .meta({ description: 'The slug of the team owner', examples: ['fsociety'] }),
              })
              .meta({ description: 'The team that owns the deployment if any' })
              .exactOptional(),
            type: z.literal('LAMBDAS'),
            url: z
              .string()
              .meta({
                description: 'A string with the unique URL of the deployment',
                examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
              }),
            userAliases: z
              .array(z.string())
              .meta({
                description:
                  'An array of domains that were provided by the user when creating the Deployment.',
                examples: [['sub1.example.com', 'sub2.example.com']],
              })
              .exactOptional(),
            version: z
              .literal(2)
              .meta({
                description: 'The platform version that was used to create the deployment.',
                examples: [2],
              }),
          })
          .meta({ description: 'The deployment including both public and private information' }),
        z
          .object({
            alias: z
              .array(z.string())
              .meta({
                description:
                  'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                examples: [[]],
              }),
            aliasAssigned: z
              .boolean()
              .meta({
                description:
                  'A boolean that will be true when the aliases from the alias property were assigned successfully',
                examples: [true],
              }),
            aliasError: z
              .object({ code: z.string(), message: z.string() })
              .nullable()
              .meta({
                description:
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                examples: [null],
              })
              .exactOptional(),
            aliasFinal: z.string().nullable().exactOptional(),
            aliasWarning: z
              .object({
                action: z.string().exactOptional(),
                code: z.string(),
                link: z.string().exactOptional(),
                message: z.string(),
              })
              .nullable()
              .exactOptional(),
            automaticAliases: z.array(z.string()).exactOptional(),
            bootedAt: z.number(),
            buildErrorAt: z.number().exactOptional(),
            buildingAt: z.number(),
            canceledAt: z.number().exactOptional(),
            checksConclusion: z
              .enum(['succeeded', 'failed', 'skipped', 'canceled'])
              .exactOptional(),
            checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
            createdAt: z
              .number()
              .meta({
                description:
                  'A number containing the date when the deployment was created in milliseconds',
                examples: [1540257589405],
              }),
            creator: z
              .object({
                uid: z
                  .string()
                  .meta({
                    description: 'The ID of the user that created the deployment',
                    examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                  }),
                username: z
                  .string()
                  .meta({
                    description: 'The username of the user that created the deployment',
                    examples: ['john-doe'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Information about the deployment creator' }),
            errorCode: z.string().exactOptional(),
            errorLink: z.string().exactOptional(),
            errorMessage: z.string().nullable().exactOptional(),
            errorStep: z.string().exactOptional(),
            gitSource: z
              .xor([
                z.object({
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  repoId: z.xor([z.string(), z.number()]),
                  sha: z.string().exactOptional(),
                  type: z.literal('github'),
                }),
                z.object({
                  org: z.string(),
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  repo: z.string(),
                  sha: z.string().exactOptional(),
                  type: z.literal('github'),
                }),
                z.object({
                  prId: z.number().nullable().exactOptional(),
                  projectId: z.xor([z.string(), z.number()]),
                  ref: z.string().nullable().exactOptional(),
                  sha: z.string().exactOptional(),
                  type: z.literal('gitlab'),
                }),
                z.object({
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  repoUuid: z.string(),
                  sha: z.string().exactOptional(),
                  type: z.literal('bitbucket'),
                  workspaceUuid: z.string().exactOptional(),
                }),
                z.object({
                  owner: z.string(),
                  prId: z.number().nullable().exactOptional(),
                  ref: z.string().nullable().exactOptional(),
                  sha: z.string().exactOptional(),
                  slug: z.string(),
                  type: z.literal('bitbucket'),
                }),
                z.object({
                  gitUrl: z.string(),
                  ref: z.string(),
                  sha: z.string(),
                  type: z.literal('custom'),
                }),
                z.object({
                  org: z.string().exactOptional(),
                  ref: z.string(),
                  repo: z.string().exactOptional(),
                  repoId: z.number(),
                  sha: z.string(),
                  type: z.literal('github'),
                }),
                z.object({
                  projectId: z.number(),
                  ref: z.string(),
                  sha: z.string(),
                  type: z.literal('gitlab'),
                }),
                z.object({
                  owner: z.string().exactOptional(),
                  ref: z.string(),
                  repoUuid: z.string(),
                  sha: z.string(),
                  slug: z.string().exactOptional(),
                  type: z.literal('bitbucket'),
                  workspaceUuid: z.string(),
                }),
              ])
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'A string holding the unique ID of the deployment',
                examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
              }),
            lambdas: z
              .array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  entrypoint: z.string().nullable().exactOptional(),
                  id: z.string(),
                  output: z.array(z.object({ functionName: z.string(), path: z.string() })),
                  readyState: z
                    .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])
                    .exactOptional(),
                  readyStateAt: z.number().exactOptional(),
                }),
              )
              .exactOptional(),
            meta: z
              .record(
                z.string(),
                z
                  .string()
                  .meta({
                    description: "An object containing the deployment's metadata",
                    examples: [{ foo: 'bar' }],
                  }),
              )
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              }),
            name: z
              .string()
              .meta({
                description:
                  'The name of the project associated with the deployment at the time that the deployment was created',
                examples: ['my-project'],
              }),
            previewCommentsEnabled: z
              .boolean()
              .meta({
                description: 'Whether or not preview comments are enabled for the deployment',
                examples: [false],
              })
              .exactOptional(),
            public: z
              .boolean()
              .meta({
                description:
                  'A boolean representing if the deployment is public or not. By default this is `false`',
                examples: [false],
              }),
            readyState: z
              .enum(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'])
              .meta({
                description:
                  'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                examples: ['READY'],
              }),
            regions: z
              .array(z.string())
              .meta({ description: 'The regions the deployment exists in', examples: [['sfo1']] }),
            source: z
              .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
              .meta({ description: 'Where was the deployment created from', examples: ['cli'] })
              .exactOptional(),
            target: z
              .enum(['production', 'staging'])
              .nullable()
              .meta({
                description:
                  'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                examples: [null],
              })
              .exactOptional(),
            team: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The ID of the team owner',
                    examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                  }),
                name: z
                  .string()
                  .meta({ description: 'The name of the team owner', examples: ['FSociety'] }),
                slug: z
                  .string()
                  .meta({ description: 'The slug of the team owner', examples: ['fsociety'] }),
              })
              .meta({ description: 'The team that owns the deployment if any' })
              .exactOptional(),
            type: z.literal('LAMBDAS'),
            url: z
              .string()
              .meta({
                description: 'A string with the unique URL of the deployment',
                examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
              }),
            userAliases: z
              .array(z.string())
              .meta({
                description:
                  'An array of domains that were provided by the user when creating the Deployment.',
                examples: [['sub1.example.com', 'sub2.example.com']],
              })
              .exactOptional(),
            version: z
              .literal(2)
              .meta({
                description: 'The platform version that was used to create the deployment.',
                examples: [2],
              }),
          })
          .meta({ description: 'The deployment including only public information' }),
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
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the deployment to be deleted',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        url: z
          .string()
          .meta({
            description: 'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
            examples: ['https://files-orcin-xi.vercel.app/'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        state: z
          .literal('DELETED')
          .meta({ description: 'A constant with the final state of the deployment.' }),
        uid: z
          .string()
          .meta({
            description: 'The removed deployment ID.',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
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
      z.object({
        aliasId: z
          .union([z.string()])
          .meta({
            description: 'The ID or alias that will be removed',
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({ status: z.literal('SUCCESS') })),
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
      z.object({
        idOrUrl: z
          .string()
          .meta({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        direction: z
          .enum(['backward', 'forward'])
          .default('forward')
          .meta({
            description: 'Order of the returned events based on the timestamp.',
            examples: ['backward'],
          })
          .exactOptional(),
        follow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({
            description: 'When enabled, this endpoint will return live events as they happen.',
            examples: [1],
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Maximum number of events to return. Provide `-1` to return all available logs.',
            examples: [100],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Deployment build ID.', examples: ['bld_cotnkcr76'] })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp for when build logs should be pulled from.',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp for when the build logs should be pulled up until.',
            examples: [1540106318643],
          })
          .exactOptional(),
        statusCode: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.string(),
          ])
          .meta({ description: 'HTTP status code range to filter events by.', examples: ['5xx'] })
          .exactOptional(),
        delimiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        builds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.xor([
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              serial: z.string(),
              text: z.string().exactOptional(),
            }),
            type: z.literal('command'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              serial: z.string(),
            }),
            type: z.literal('deployment-state'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              serial: z.string(),
            }),
            type: z.literal('delimiter'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              created: z.number(),
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              serial: z.string(),
              text: z.string().exactOptional(),
            }),
            type: z.literal('exit'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              requestId: z.string().exactOptional(),
              serial: z.string(),
              text: z.string().exactOptional(),
            }),
            type: z.literal('middleware'),
          }),
          z.object({
            created: z.number(),
            payload: z.object({
              date: z.number(),
              deploymentId: z.string(),
              id: z.string(),
              info: z.object({
                entrypoint: z.string().exactOptional(),
                name: z.string(),
                path: z.string().exactOptional(),
                step: z.string().exactOptional(),
                type: z.string(),
              }),
              requestId: z.string().exactOptional(),
              serial: z.string(),
              statusCode: z.number().exactOptional(),
              text: z.string().exactOptional(),
            }),
            type: z.enum([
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
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        aliases: z
          .array(
            z
              .object({
                alias: z
                  .string()
                  .meta({
                    description:
                      'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                    examples: ['my-alias.vercel.app'],
                  }),
                created: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The date when the alias was created',
                    examples: ['2017-04-26T23:00:34.232Z'],
                  }),
                protectionBypass: z
                  .record(z.string(), z.string())
                  .meta({ description: 'Construct a type with a set of properties K of type T' })
                  .exactOptional(),
                redirect: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Target destination domain for redirect when the alias is a redirect',
                  })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({
                    description: 'The unique identifier of the alias',
                    examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
                  }),
              })
              .meta({ description: 'A list of the aliases assigned to the deployment' }),
          )
          .meta({ description: 'A list of the aliases assigned to the deployment' }),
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
      z.object({
        id: z
          .union([z.string()])
          .meta({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        teamId: z.string().exactOptional(),
        alias: z
          .string()
          .meta({
            description: 'The alias we want to assign to the deployment defined in the URL',
            examples: ['my-alias.vercel.app'],
          })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({
            description:
              'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        alias: z
          .string()
          .meta({ description: 'The assigned alias name', examples: ['my-alias.vercel.app'] }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date when the alias was created',
            examples: ['2017-04-26T23:00:34.232Z'],
          }),
        oldDeploymentId: z
          .string()
          .nullable()
          .meta({
            description:
              'The unique identifier of the previously aliased deployment, only received when the alias was used before',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'The unique identifier of the alias',
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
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
      z.object({
        domain: z
          .string()
          .meta({
            description: 'The domain used to create the DNS record.',
            examples: ['example.com'],
          }),
        teamId: z.string().exactOptional(),
        type: z
          .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
          .meta({ description: 'The type of record, it could be one of the valid DNS records.' }),
      }),
    )
    .output(
      z.xor([
        z.object({ uid: z.string(), updated: z.number() }),
        z.object({
          uid: z
            .string()
            .meta({
              description: 'The id of the newly created DNS record',
              examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'],
            }),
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
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        recordId: z.string().meta({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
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
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z.xor([
        z.object({
          urls: z
            .array(z.string())
            .meta({
              description: 'Array of URLs where the file was updated',
              examples: [['example-upload.aws.com']],
            }),
        }),
        z.object({}),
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
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          branch: z
            .string()
            .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
            .exactOptional(),
          clientId: z
            .string()
            .meta({
              description: 'The oauth2 client application id that created this log drain',
              examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
            })
            .exactOptional(),
          configurationId: z
            .string()
            .meta({
              description: 'The client configuration this log drain was created with',
              examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
            })
            .exactOptional(),
          createdAt: z
            .number()
            .meta({
              description: 'A timestamp that tells you when the log drain was created',
              examples: [1558531915505],
            }),
          createdFrom: z
            .enum(['self-served', 'integration'])
            .meta({
              description: 'Whether the log drain was created by an integration or by a user',
              examples: ['integration'],
            })
            .exactOptional(),
          deliveryFormat: z
            .enum(['json', 'ndjson', 'syslog'])
            .meta({ description: 'The delivery log format', examples: ['json'] })
            .exactOptional(),
          environment: z
            .enum(['production', 'preview'])
            .meta({ description: 'The environment of log drain', examples: ['production'] })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description: 'Construct a type with a set of properties K of type T',
              examples: ['{"Authorization": "Bearer 123"}'],
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
              examples: ['ld_nBuA7zCID8g4QZ8g'],
            }),
          name: z
            .string()
            .meta({ description: 'The name of the log drain', examples: ['My first log drain'] }),
          ownerId: z
            .string()
            .meta({
              description:
                'The identifier of the team or user whose events will trigger the log drain',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            }),
          projectId: z
            .string()
            .nullable()
            .meta({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] })
            .exactOptional(),
          projectIds: z
            .array(z.string())
            .meta({
              description: 'The identifier of the projects this log drain is associated with',
              examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
            })
            .exactOptional(),
          sources: z
            .array(
              z
                .enum(['static', 'lambda', 'build', 'edge', 'external'])
                .meta({
                  description:
                    'The sources from which logs are currently being delivered to this log drain.',
                  examples: [['build', 'edge']],
                }),
            )
            .meta({
              description:
                'The sources from which logs are currently being delivered to this log drain.',
              examples: [['build', 'edge']],
            })
            .exactOptional(),
          type: z
            .enum(['json', 'ndjson', 'syslog'])
            .meta({ description: 'The type of log format', examples: ['json'] }),
          url: z
            .string()
            .meta({
              description: 'The URL to call when logs are generated',
              examples: ['https://example.com/log-drain'],
            }),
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
      z.object({
        teamId: z.string().exactOptional(),
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({ description: 'The delivery log format', examples: ['json'] })
          .exactOptional(),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to be sent together with the request' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[A-z0-9_ -]+$/)
          .max(100)
          .meta({ description: 'The name of the log drain', examples: ['My first log drain'] }),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        secret: z
          .string()
          .regex(/^[A-z0-9_ -]+$/)
          .max(100)
          .meta({
            description:
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            examples: ['a1Xsfd325fXcs'],
          })
          .exactOptional(),
        sources: z
          .array(z.enum(['static', 'lambda', 'build', 'edge', 'external']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        url: z
          .url()
          .regex(/^(https?|syslog\\+tls|syslog):\/\//)
          .meta({
            description:
              'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
            examples: ['https://example.com/log-drain'],
          }),
      }),
    )
    .output(
      z.object({
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        clientId: z
          .string()
          .meta({
            description: 'The oauth2 client application id that created this log drain',
            examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
          })
          .exactOptional(),
        configurationId: z
          .string()
          .meta({
            description: 'The client configuration this log drain was created with',
            examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
          })
          .exactOptional(),
        createdAt: z
          .number()
          .meta({
            description: 'A timestamp that tells you when the log drain was created',
            examples: [1558531915505],
          }),
        createdFrom: z
          .enum(['self-served', 'integration'])
          .meta({
            description: 'Whether the log drain was created by an integration or by a user',
            examples: ['integration'],
          })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({ description: 'The delivery log format', examples: ['json'] })
          .exactOptional(),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({
            description: 'Construct a type with a set of properties K of type T',
            examples: ['{"Authorization": "Bearer 123"}'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
            examples: ['ld_nBuA7zCID8g4QZ8g'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the log drain', examples: ['My first log drain'] }),
        ownerId: z
          .string()
          .meta({
            description:
              'The identifier of the team or user whose events will trigger the log drain',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          }),
        projectId: z
          .string()
          .nullable()
          .meta({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] })
          .exactOptional(),
        projectIds: z
          .array(z.string())
          .meta({
            description: 'The identifier of the projects this log drain is associated with',
            examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
          })
          .exactOptional(),
        sources: z
          .array(
            z
              .enum(['static', 'lambda', 'build', 'edge', 'external'])
              .meta({
                description:
                  'The sources from which logs are currently being delivered to this log drain.',
                examples: [['build', 'edge']],
              }),
          )
          .meta({
            description:
              'The sources from which logs are currently being delivered to this log drain.',
            examples: [['build', 'edge']],
          })
          .exactOptional(),
        type: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({ description: 'The type of log format', examples: ['json'] }),
        url: z
          .string()
          .meta({
            description: 'The URL to call when logs are generated',
            examples: ['https://example.com/log-drain'],
          }),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The name or the unique identifier to which the secret belongs to.',
            examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        created: z
          .number()
          .meta({
            description: 'The date when the secret was created.',
            examples: ['2021-02-10T13:11:49.180Z'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the deleted secret.', examples: ['my-api-key'] }),
        uid: z
          .string()
          .meta({
            description: 'The unique identifier of the deleted secret.',
            examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
          }),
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
      z.object({
        name: z.string(),
        teamId: z.string().exactOptional(),
        decryptable: z
          .boolean()
          .meta({
            description: 'Whether the secret value can be decrypted after it has been created.',
            examples: [true],
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Associate a secret to a project.',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
            deprecated: true,
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'The value of the new secret.', examples: ['some secret value'] }),
      }),
    )
    .output(
      z.object({
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date when the secret was created.',
            examples: ['2021-02-10T13:11:49.180Z'],
          }),
        createdAt: z
          .number()
          .meta({
            description: 'Timestamp for when the secret was created.',
            examples: [1609492210000],
          })
          .exactOptional(),
        decryptable: z
          .boolean()
          .meta({
            description:
              'Indicates whether the secret value can be decrypted after it has been created.',
            examples: [true],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the secret.', examples: ['my-api-key'] }),
        projectId: z
          .string()
          .meta({
            description: 'The unique identifier of the project which the secret belongs to.',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
          })
          .exactOptional(),
        teamId: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the team the secret was created for.',
            examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'The unique identifier of the secret.',
            examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
          }),
        userId: z
          .string()
          .meta({
            description: 'The unique identifier of the user who created the secret.',
            examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
          })
          .exactOptional(),
        value: z.object({
          data: z.array(z.number()).exactOptional(),
          type: z.literal('Buffer').exactOptional(),
        }),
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
      z.object({
        name: z.string().meta({ description: 'The name of the secret.', examples: ['my-api-key'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Enables basic storage and retrieval of dates and times.' }),
        name: z.string(),
        oldName: z.string(),
        uid: z.string(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of Teams which may be returned.', examples: [20] })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp (in milliseconds) to only include Teams created since then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp (in milliseconds) to only include Teams created until then.',
            examples: [1540095775951],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          pagination: PaginationSchema,
          teams: z.array(z.xor([TeamSchema, TeamLimitedSchema])),
        })
        .meta({ description: 'A paginated list of teams.' }),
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
    .input(z.object({ teamId: z.string(), slug: z.string().exactOptional() }))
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
      z.object({
        teamId: z.string(),
        avatar: z
          .string()
          .meta({ description: 'The hash value of an uploaded image.' })
          .exactOptional(),
        description: z
          .string()
          .max(140)
          .meta({
            description: 'A short text that describes the team.',
            examples: ['Our mission is to make cloud computing accessible to everyone'],
          })
          .exactOptional(),
        emailDomain: z
          .string()
          .nullable()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        enablePreviewFeedback: z
          .string()
          .meta({
            description: 'Enable preview comments: one of on, off or default.',
            examples: ['on'],
          })
          .exactOptional(),
        migrateExistingEnvVariablesToSensitive: z
          .boolean()
          .meta({
            description:
              'Runs a task that migrates all existing environment variables to sensitive environment variables.',
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the team.', examples: ['My Team'] })
          .exactOptional(),
        previewDeploymentSuffix: z
          .hostname()
          .nullable()
          .meta({
            description: 'Suffix that will be used for all preview deployments.',
            examples: ['example.dev'],
          })
          .exactOptional(),
        regenerateInviteCode: z
          .boolean()
          .meta({
            description: 'Create a new invite code and replace the current one.',
            examples: [true],
          })
          .exactOptional(),
        remoteCaching: z
          .strictObject({
            enabled: z
              .boolean()
              .meta({
                description: 'Enable or disable remote caching for the team.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Whether or not remote caching is enabled for the team' })
          .exactOptional(),
        saml: z
          .strictObject({
            enforced: z
              .boolean()
              .meta({
                description: 'Require that members of the team use SAML Single Sign-On.',
                examples: [true],
              })
              .exactOptional(),
            roles: z
              .record(z.string(), z.enum(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']))
              .exactOptional(),
          })
          .exactOptional(),
        sensitiveEnvironmentVariablePolicy: z
          .string()
          .meta({
            description: 'Sensitive environment variable policy: one of on, off or default.',
            examples: ['on'],
          })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'A new slug for the team.', examples: ['my-team'] })
          .exactOptional(),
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
      z.object({
        teamId: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Limit how many teams should be returned', examples: [20] })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp in milliseconds to only include members added since then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp in milliseconds to only include members added until then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Search team members by their name, username, and email.' })
          .exactOptional(),
        role: z
          .enum(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER'])
          .meta({
            description: 'Only return members with the specified team role.',
            examples: ['OWNER'],
          })
          .exactOptional(),
        excludeProject: z
          .string()
          .meta({ description: 'Exclude members who belong to the specified project.' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          emailInviteCodes: z
            .array(
              z.object({
                createdAt: z.number().exactOptional(),
                email: z.string().exactOptional(),
                id: z.string(),
                isDSyncUser: z.boolean(),
                role: z.enum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              }),
            )
            .exactOptional(),
          members: z.array(
            z.object({
              accessRequestedAt: z
                .number()
                .meta({
                  description:
                    'Timestamp in milliseconds for when this team member was accepted by an owner.',
                  examples: [1588820733602],
                })
                .exactOptional(),
              avatar: z
                .string()
                .meta({
                  description: 'ID of the file for the Avatar of this member.',
                  examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'],
                })
                .exactOptional(),
              bitbucket: z
                .object({
                  accountId: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  login: z.string().exactOptional(),
                  userId: z.number().exactOptional(),
                })
                .meta({ description: 'Information about the Bitbucket account of this user.' })
                .exactOptional(),
              confirmed: z
                .boolean()
                .meta({
                  description: 'Boolean that indicates if this member was confirmed by an owner.',
                  examples: [true],
                }),
              createdAt: z
                .number()
                .meta({
                  description: 'Timestamp in milliseconds when this member was added.',
                  examples: [1588720733602],
                }),
              email: z
                .string()
                .meta({
                  description: 'The email of this member.',
                  examples: ['jane.doe@example.com'],
                }),
              github: z
                .object({
                  accountId: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  login: z.string().exactOptional(),
                  userId: z.number().exactOptional(),
                })
                .meta({ description: 'Information about the GitHub account for this user.' })
                .exactOptional(),
              gitlab: z
                .object({
                  accountId: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  login: z.string().exactOptional(),
                  userId: z.number().exactOptional(),
                })
                .meta({ description: 'Information about the GitLab account of this user.' })
                .exactOptional(),
              joinedFrom: z
                .object({
                  commitId: z.string().exactOptional(),
                  dsyncConnectedAt: z.number().exactOptional(),
                  dsyncUserId: z.string().exactOptional(),
                  gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
                  gitUserLogin: z.string().exactOptional(),
                  idpUserId: z.string().exactOptional(),
                  origin: z.enum([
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
                  repoId: z.string().exactOptional(),
                  repoPath: z.string().exactOptional(),
                  ssoConnectedAt: z.number().exactOptional(),
                  ssoUserId: z.string().exactOptional(),
                })
                .meta({
                  description:
                    'Map with information about the members origin if they joined by requesting access.',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of this user.', examples: ['Jane Doe'] })
                .exactOptional(),
              role: z
                .enum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING'])
                .meta({ description: 'Role of this user in the team.', examples: ['OWNER'] }),
              uid: z
                .string()
                .meta({
                  description: 'The ID of this user.',
                  examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
                }),
              username: z
                .string()
                .meta({ description: 'The unique username of this user.', examples: ['jane-doe'] }),
            }),
          ),
          pagination: z.object({
            count: z
              .number()
              .meta({ description: 'Amount of items in the current page.', examples: [20] }),
            hasNext: z.boolean(),
            next: z
              .number()
              .nullable()
              .meta({
                description: 'Timestamp that must be used to request the next page.',
                examples: [1540095775951],
              }),
            prev: z
              .number()
              .nullable()
              .meta({
                description: 'Timestamp that must be used to request the previous page.',
                examples: [1540095775951],
              }),
          }),
        })
        .meta({ description: 'Paginated list of members for the team.' }),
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
      z
        .object({ user: z.xor([AuthUserSchema, AuthUserLimitedSchema]) })
        .meta({ description: 'Successful response.' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of items which may be returned.', examples: [20] })
          .exactOptional(),
        since: z
          .string()
          .meta({
            description: 'Timestamp to only include items created since then.',
            examples: ['2019-12-08T10:00:38.976Z'],
          })
          .exactOptional(),
        until: z
          .string()
          .meta({
            description: 'Timestamp to only include items created until then.',
            examples: ['2019-12-09T23:00:38.976Z'],
          })
          .exactOptional(),
        types: z
          .string()
          .meta({
            description: 'Comma-delimited list of event \\"types\\" to filter the results by.',
            examples: ['login,team-member-join,domain-buy'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'When retrieving events for a Team, the `userId` parameter may be specified to filter events generated by a specific member of the Team.',
            examples: ['aeIInYVk59zbFF2SxfyxxmuO'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          events: z
            .array(UserEventSchema)
            .meta({ description: 'Array of events generated by the User.' }),
        })
        .meta({ description: 'Successful response.' }),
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
      z.object({
        id: z
          .string()
          .meta({
            description: 'Filter out secrets based on comma separated secret ids.',
            examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k,sec_fGc5iV0rV3ZSrFrHiruRnouQ'],
            deprecated: true,
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter out secrets that belong to a project.',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
            deprecated: true,
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        pagination: PaginationSchema,
        secrets: z.array(
          z
            .object({
              created: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The date when the secret was created.',
                  examples: ['2021-02-10T13:11:49.180Z'],
                }),
              createdAt: z
                .number()
                .meta({
                  description: 'Timestamp for when the secret was created.',
                  examples: [1609492210000],
                })
                .exactOptional(),
              decryptable: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the secret value can be decrypted after it has been created.',
                  examples: [true],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the secret.', examples: ['my-api-key'] }),
              projectId: z
                .string()
                .meta({
                  description: 'The unique identifier of the project which the secret belongs to.',
                  examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
                })
                .exactOptional(),
              teamId: z
                .string()
                .nullable()
                .meta({
                  description: 'The unique identifier of the team the secret was created for.',
                  examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                })
                .exactOptional(),
              uid: z
                .string()
                .meta({
                  description: 'The unique identifier of the secret.',
                  examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
                }),
              userId: z
                .string()
                .meta({
                  description: 'The unique identifier of the user who created the secret.',
                  examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                })
                .exactOptional(),
              value: z.string().meta({ description: 'The value of the secret.' }).exactOptional(),
            })
            .meta({ description: 'Data representing a secret.' }),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The name or the unique identifier to which the secret belongs to.',
            examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'],
          }),
        decrypt: z
          .enum(['true', 'false'])
          .meta({
            description:
              'Whether to try to decrypt the value of the secret. Only works if `decryptable` has been set to `true` when the secret was created.',
            examples: ['true'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          created: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date when the secret was created.',
              examples: ['2021-02-10T13:11:49.180Z'],
            }),
          createdAt: z
            .number()
            .meta({
              description: 'Timestamp for when the secret was created.',
              examples: [1609492210000],
            })
            .exactOptional(),
          decryptable: z
            .boolean()
            .meta({
              description:
                'Indicates whether the secret value can be decrypted after it has been created.',
              examples: [true],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the secret.', examples: ['my-api-key'] }),
          projectId: z
            .string()
            .meta({
              description: 'The unique identifier of the project which the secret belongs to.',
              examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
            })
            .exactOptional(),
          teamId: z
            .string()
            .nullable()
            .meta({
              description: 'The unique identifier of the team the secret was created for.',
              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
            })
            .exactOptional(),
          uid: z
            .string()
            .meta({
              description: 'The unique identifier of the secret.',
              examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
            }),
          userId: z
            .string()
            .meta({
              description: 'The unique identifier of the user who created the secret.',
              examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
            })
            .exactOptional(),
          value: z.string().meta({ description: 'The value of the secret.' }).exactOptional(),
        })
        .meta({ description: 'Data representing a secret.' }),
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
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z
        .object({
          bearerToken: z
            .string()
            .meta({
              description:
                "The authentication token's actual value. This token is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
              examples: ['uRKJSTt0L4RaSkiMj41QTkxM'],
            }),
          token: AuthTokenSchema,
        })
        .meta({ description: 'Successful response.' }),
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
      z.object({
        tokenId: z
          .string()
          .meta({
            description:
              'The identifier of the token to invalidate. The special value \\"current\\" may be supplied, which invalidates the token that the HTTP request was authenticated with.',
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
      }),
    )
    .output(
      z
        .object({
          tokenId: z
            .string()
            .meta({
              description: 'The unique identifier of the token that was deleted.',
              examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
            }),
        })
        .meta({ description: 'Authentication token successfully deleted.' }),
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
      z.object({
        domain: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
            z.string(),
          ])
          .meta({
            description: 'Get only aliases of the given domain name',
            examples: ['my-test-domain.com'],
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get only aliases created after the provided timestamp',
            examples: [1540095775951],
            deprecated: true,
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of aliases to list from a request', examples: [10] })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter aliases from the given `projectId`',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get aliases created after this JavaScript timestamp',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get aliases created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        rollbackDeploymentId: z
          .string()
          .meta({
            description: 'Get aliases that would be rolled back for the given deployment',
            examples: ['dpl_XXX'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        aliases: z.array(
          z.object({
            alias: z
              .string()
              .meta({
                description:
                  'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                examples: ['my-alias.vercel.app'],
              }),
            created: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The date when the alias was created',
                examples: ['2017-04-26T23:00:34.232Z'],
              }),
            createdAt: z
              .number()
              .meta({
                description:
                  'The date when the alias was created in milliseconds since the UNIX epoch',
                examples: [1540095775941],
              })
              .exactOptional(),
            creator: z
              .object({
                email: z
                  .string()
                  .meta({
                    description: 'Email of the user who created the alias',
                    examples: ['john-doe@gmail.com'],
                  }),
                uid: z
                  .string()
                  .meta({
                    description: 'ID of the user who created the alias',
                    examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                  }),
                username: z
                  .string()
                  .meta({
                    description: 'Username of the user who created the alias',
                    examples: ['john-doe'],
                  }),
              })
              .meta({ description: 'Information of the user who created the alias' })
              .exactOptional(),
            deletedAt: z
              .number()
              .meta({
                description:
                  'The date when the alias was deleted in milliseconds since the UNIX epoch',
                examples: [1540095775941],
              })
              .exactOptional(),
            deployment: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The deployment unique identifier',
                    examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                  }),
                meta: z
                  .string()
                  .meta({ description: 'The deployment metadata', examples: [{}] })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description: 'The deployment unique URL',
                    examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                  }),
              })
              .meta({ description: 'A map with the deployment ID, URL and metadata' })
              .exactOptional(),
            deploymentId: z
              .string()
              .nullable()
              .meta({
                description: 'The deployment ID',
                examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
              }),
            projectId: z
              .string()
              .nullable()
              .meta({
                description: 'The unique identifier of the project',
                examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
              }),
            protectionBypass: z
              .record(z.string(), z.string())
              .meta({ description: 'Construct a type with a set of properties K of type T' })
              .exactOptional(),
            redirect: z
              .string()
              .nullable()
              .meta({
                description: 'Target destination domain for redirect when the alias is a redirect',
              })
              .exactOptional(),
            redirectStatusCode: z
              .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
              .nullable()
              .meta({ description: 'Status code to be used on redirect' })
              .exactOptional(),
            uid: z.string().meta({ description: 'The unique identifier of the alias' }),
            updatedAt: z
              .number()
              .meta({
                description:
                  'The date when the alias was updated in milliseconds since the UNIX epoch',
                examples: [1540095775941],
              })
              .exactOptional(),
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
      z.object({
        idOrAlias: z
          .string()
          .meta({
            description: 'The alias or alias ID to be retrieved',
            examples: ['example.vercel.app'],
          }),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get the alias only if it was created after the provided timestamp',
            examples: [1540095775951],
            deprecated: true,
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Get the alias only if it is assigned to the provided project ID',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get the alias only if it was created after this JavaScript timestamp',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get the alias only if it was created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        alias: z
          .string()
          .meta({
            description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
            examples: ['my-alias.vercel.app'],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date when the alias was created',
            examples: ['2017-04-26T23:00:34.232Z'],
          }),
        createdAt: z
          .number()
          .meta({
            description: 'The date when the alias was created in milliseconds since the UNIX epoch',
            examples: [1540095775941],
          })
          .exactOptional(),
        creator: z
          .object({
            email: z
              .string()
              .meta({
                description: 'Email of the user who created the alias',
                examples: ['john-doe@gmail.com'],
              }),
            uid: z
              .string()
              .meta({
                description: 'ID of the user who created the alias',
                examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
              }),
            username: z
              .string()
              .meta({
                description: 'Username of the user who created the alias',
                examples: ['john-doe'],
              }),
          })
          .meta({ description: 'Information of the user who created the alias' })
          .exactOptional(),
        deletedAt: z
          .number()
          .meta({
            description: 'The date when the alias was deleted in milliseconds since the UNIX epoch',
            examples: [1540095775941],
          })
          .exactOptional(),
        deployment: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The deployment unique identifier',
                examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
              }),
            meta: z
              .string()
              .meta({ description: 'The deployment metadata', examples: [{}] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The deployment unique URL',
                examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
              }),
          })
          .meta({ description: 'A map with the deployment ID, URL and metadata' })
          .exactOptional(),
        deploymentId: z
          .string()
          .nullable()
          .meta({
            description: 'The deployment ID',
            examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
          }),
        projectId: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the project',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        protectionBypass: z
          .record(z.string(), z.string())
          .meta({ description: 'Construct a type with a set of properties K of type T' })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({
            description: 'Target destination domain for redirect when the alias is a redirect',
          })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code to be used on redirect' })
          .exactOptional(),
        uid: z.string().meta({ description: 'The unique identifier of the alias' }),
        updatedAt: z
          .number()
          .meta({
            description: 'The date when the alias was updated in milliseconds since the UNIX epoch',
            examples: [1540095775941],
          })
          .exactOptional(),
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
      z.object({
        teamId: z.string().exactOptional(),
        method: z
          .string()
          .meta({
            description:
              'The domain operation to perform. It can be either `add` or `transfer-in`.',
            examples: ['transfer-in'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        domain: z.object({
          boughtAt: z
            .number()
            .nullable()
            .meta({
              description:
                'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
              examples: [1613602938882],
            }),
          createdAt: z
            .number()
            .meta({
              description: 'Timestamp in milliseconds when the domain was created in the registry.',
              examples: [1613602938882],
            }),
          creator: z
            .object({
              customerId: z.string().nullable().exactOptional(),
              email: z.string(),
              id: z.string(),
              isDomainReseller: z.boolean().exactOptional(),
              username: z.string(),
            })
            .meta({
              description:
                "An object containing information of the domain creator, including the user's id, username, and email.",
              examples: [
                {
                  email: 'demo@example.com',
                  id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                  username: 'vercel_user',
                },
              ],
            }),
          customNameservers: z
            .array(z.string())
            .meta({
              description:
                'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
              examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
            })
            .exactOptional(),
          expiresAt: z
            .number()
            .nullable()
            .meta({
              description:
                'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
              examples: [1613602938882],
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the domain.',
              examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
            }),
          intendedNameservers: z
            .array(z.string())
            .meta({
              description:
                'A list of the intended nameservers for the domain to point to Vercel DNS.',
              examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
            }),
          name: z.string().meta({ description: 'The domain name.', examples: ['example.com'] }),
          nameservers: z
            .array(z.string())
            .meta({
              description: 'A list of the current nameservers of the domain.',
              examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
            }),
          orderedAt: z
            .number()
            .meta({
              description: 'Timestamp in milliseconds at which the domain was ordered.',
              examples: [1613602938882],
            })
            .exactOptional(),
          renew: z
            .boolean()
            .meta({
              description: 'Indicates whether the domain is set to automatically renew.',
              examples: [true],
            })
            .exactOptional(),
          serviceType: z
            .enum(['zeit.world', 'external', 'na'])
            .meta({
              description:
                'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
              examples: ['zeit.world'],
            }),
          transferStartedAt: z
            .number()
            .meta({
              description:
                'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
              examples: [1613602938882],
            })
            .exactOptional(),
          transferredAt: z
            .number()
            .nullable()
            .meta({
              description:
                'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
              examples: [1613602938882],
            })
            .exactOptional(),
          verified: z
            .boolean()
            .meta({ description: 'If the domain has the ownership verified.', examples: [true] }),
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
      z.object({
        teamId: z.string().exactOptional(),
        expectedPrice: z
          .number()
          .meta({
            description: 'The price you expect to be charged for the purchase.',
            examples: [10],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The domain name to purchase.', examples: ['example.com'] }),
        renew: z
          .boolean()
          .meta({
            description: 'Indicates whether the domain should be automatically renewed.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        domain: z.object({
          created: z.number(),
          ns: z.array(z.string()),
          pending: z.boolean(),
          uid: z.string(),
          verified: z.boolean(),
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
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which the price needs to be checked.',
            examples: ['example.com'],
          }),
        type: z
          .enum(['new', 'renewal'])
          .meta({
            description: 'In which status of the domain the price needs to be checked.',
            examples: ['new'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          period: z
            .number()
            .meta({
              description: 'The number of years the domain could be held before paying again.',
              examples: [1],
            }),
          price: z.number().meta({ description: 'The domain price in USD.', examples: [20] }),
        })
        .meta({
          description: 'Successful response which returns the price of the domain and the period.',
        }),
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
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which we would like to check the status.',
            examples: ['example.com'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({ available: z.boolean() })),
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
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        limit: z
          .string()
          .meta({
            description: 'Maximum number of records to list from a request.',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .string()
          .meta({
            description: 'Get records created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .string()
          .meta({
            description: 'Get records created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.string(),
        z.object({
          records: z.array(
            z.object({
              created: z.number().nullable(),
              createdAt: z.number().nullable(),
              creator: z.string(),
              id: z.string(),
              mxPriority: z.number().exactOptional(),
              name: z.string(),
              priority: z.number().exactOptional(),
              slug: z.string(),
              type: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
              updated: z.number().nullable(),
              updatedAt: z.number().nullable(),
              value: z.string(),
            }),
          ),
        }),
        z
          .object({
            pagination: PaginationSchema,
            records: z.array(
              z.object({
                created: z.number().nullable(),
                createdAt: z.number().nullable(),
                creator: z.string(),
                id: z.string(),
                mxPriority: z.number().exactOptional(),
                name: z.string(),
                priority: z.number().exactOptional(),
                slug: z.string(),
                type: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
                updated: z.number().nullable(),
                updatedAt: z.number().nullable(),
                value: z.string(),
              }),
            ),
          })
          .meta({ description: 'Successful response retrieving a list of paginated DNS records.' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of domains to list from a request.',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        domains: z.array(
          z.object({
            boughtAt: z
              .number()
              .nullable()
              .meta({
                description:
                  'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                examples: [1613602938882],
              }),
            createdAt: z
              .number()
              .meta({
                description:
                  'Timestamp in milliseconds when the domain was created in the registry.',
                examples: [1613602938882],
              }),
            creator: z
              .object({
                customerId: z.string().nullable().exactOptional(),
                email: z.string(),
                id: z.string(),
                isDomainReseller: z.boolean().exactOptional(),
                username: z.string(),
              })
              .meta({
                description:
                  "An object containing information of the domain creator, including the user's id, username, and email.",
                examples: [
                  {
                    email: 'demo@example.com',
                    id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                    username: 'vercel_user',
                  },
                ],
              }),
            customNameservers: z
              .array(z.string())
              .meta({
                description:
                  'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
              })
              .exactOptional(),
            expiresAt: z
              .number()
              .nullable()
              .meta({
                description:
                  'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                examples: [1613602938882],
              }),
            id: z
              .string()
              .meta({
                description: 'The unique identifier of the domain.',
                examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
              }),
            intendedNameservers: z
              .array(z.string())
              .meta({
                description:
                  'A list of the intended nameservers for the domain to point to Vercel DNS.',
                examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
              }),
            name: z.string().meta({ description: 'The domain name.', examples: ['example.com'] }),
            nameservers: z
              .array(z.string())
              .meta({
                description: 'A list of the current nameservers of the domain.',
                examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
              }),
            orderedAt: z
              .number()
              .meta({
                description: 'Timestamp in milliseconds at which the domain was ordered.',
                examples: [1613602938882],
              })
              .exactOptional(),
            renew: z
              .boolean()
              .meta({
                description: 'Indicates whether the domain is set to automatically renew.',
                examples: [true],
              })
              .exactOptional(),
            serviceType: z
              .enum(['zeit.world', 'external', 'na'])
              .meta({
                description:
                  'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                examples: ['zeit.world'],
              }),
            transferStartedAt: z
              .number()
              .meta({
                description:
                  'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                examples: [1613602938882],
              })
              .exactOptional(),
            transferredAt: z
              .number()
              .nullable()
              .meta({
                description:
                  'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                examples: [1613602938882],
              })
              .exactOptional(),
            verified: z
              .boolean()
              .meta({ description: 'If the domain has the ownership verified.', examples: [true] }),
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
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        domain: z.object({
          boughtAt: z
            .number()
            .nullable()
            .meta({
              description:
                'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
              examples: [1613602938882],
            }),
          createdAt: z
            .number()
            .meta({
              description: 'Timestamp in milliseconds when the domain was created in the registry.',
              examples: [1613602938882],
            }),
          creator: z
            .object({
              customerId: z.string().nullable().exactOptional(),
              email: z.string(),
              id: z.string(),
              isDomainReseller: z.boolean().exactOptional(),
              username: z.string(),
            })
            .meta({
              description:
                "An object containing information of the domain creator, including the user's id, username, and email.",
              examples: [
                {
                  email: 'demo@example.com',
                  id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                  username: 'vercel_user',
                },
              ],
            }),
          customNameservers: z
            .array(z.string())
            .meta({
              description:
                'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
              examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
            })
            .exactOptional(),
          expiresAt: z
            .number()
            .nullable()
            .meta({
              description:
                'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
              examples: [1613602938882],
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the domain.',
              examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
            }),
          intendedNameservers: z
            .array(z.string())
            .meta({
              description:
                'A list of the intended nameservers for the domain to point to Vercel DNS.',
              examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
            }),
          name: z.string().meta({ description: 'The domain name.', examples: ['example.com'] }),
          nameservers: z
            .array(z.string())
            .meta({
              description: 'A list of the current nameservers of the domain.',
              examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
            }),
          orderedAt: z
            .number()
            .meta({
              description: 'Timestamp in milliseconds at which the domain was ordered.',
              examples: [1613602938882],
            })
            .exactOptional(),
          renew: z
            .boolean()
            .meta({
              description: 'Indicates whether the domain is set to automatically renew.',
              examples: [true],
            })
            .exactOptional(),
          serviceType: z
            .enum(['zeit.world', 'external', 'na'])
            .meta({
              description:
                'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
              examples: ['zeit.world'],
            }),
          suffix: z.boolean(),
          transferStartedAt: z
            .number()
            .meta({
              description:
                'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
              examples: [1613602938882],
            })
            .exactOptional(),
          transferredAt: z
            .number()
            .nullable()
            .meta({
              description:
                'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
              examples: [1613602938882],
            })
            .exactOptional(),
          verified: z
            .boolean()
            .meta({ description: 'If the domain has the ownership verified.', examples: [true] }),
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
      z.object({
        pagination: PaginationSchema,
        testingToken: AuthTokenSchema,
        tokens: z.array(AuthTokenSchema),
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
      z.object({
        tokenId: z
          .string()
          .meta({
            description:
              'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
      }),
    )
    .output(z.object({ token: AuthTokenSchema }).meta({ description: 'Successful response.' })),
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
      z.object({
        app: z
          .string()
          .meta({ description: 'Name of the deployment.', examples: ['docs'] })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Gets the deployment created after this Date timestamp. (default: current time)',
            examples: [1612948664566],
            deprecated: true,
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of deployments to list from a request.',
            examples: [10],
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter deployments from the given `projectId`.',
            examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
          })
          .exactOptional(),
        target: z
          .enum(['production', 'preview'])
          .meta({
            description: 'Filter deployments based on the environment.',
            examples: ['production'],
          })
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Gets the deployment created before this Date timestamp. (default: current time)',
            examples: [1612948664566],
            deprecated: true,
          })
          .exactOptional(),
        users: z
          .string()
          .meta({
            description: 'Filter out deployments based on users who have created the deployment.',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get Deployments created after this JavaScript timestamp.',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get Deployments created before this JavaScript timestamp.',
            examples: [1540095775951],
          })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description:
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
            examples: ['BUILDING,READY'],
          })
          .exactOptional(),
        rollbackCandidate: z
          .stringbool()
          .meta({ description: 'Filter deployments based on their rollback candidacy' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        deployments: z.array(
          z.object({
            aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
            aliasError: z
              .object({ code: z.string(), message: z.string() })
              .nullable()
              .meta({ description: 'An error object in case aliasing of the deployment failed.' })
              .exactOptional(),
            buildingAt: z
              .number()
              .meta({
                description: 'Timestamp of when the deployment started building at.',
                examples: [1609492210000],
              })
              .exactOptional(),
            checksConclusion: z
              .enum(['succeeded', 'failed', 'skipped', 'canceled'])
              .meta({ description: 'Conclusion for checks' })
              .exactOptional(),
            checksState: z
              .enum(['registered', 'running', 'completed'])
              .meta({ description: 'State of all registered checks' })
              .exactOptional(),
            created: z
              .number()
              .meta({
                description: 'Timestamp of when the deployment got created.',
                examples: [1609492210000],
              }),
            createdAt: z
              .number()
              .meta({
                description: 'Timestamp of when the deployment got created.',
                examples: [1609492210000],
              })
              .exactOptional(),
            creator: z
              .object({
                email: z
                  .string()
                  .meta({
                    description: 'The email address of the user.',
                    examples: ['example@example.com'],
                  })
                  .exactOptional(),
                githubLogin: z
                  .string()
                  .meta({ description: 'The GitHub login of the user.', examples: ['johndoe'] })
                  .exactOptional(),
                gitlabLogin: z
                  .string()
                  .meta({ description: 'The GitLab login of the user.', examples: ['johndoe'] })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({
                    description: 'The unique identifier of the user.',
                    examples: ['eLrCnEgbKhsHyfbiNR7E8496'],
                  }),
                username: z
                  .string()
                  .meta({ description: 'The username of the user.', examples: ['johndoe'] })
                  .exactOptional(),
              })
              .meta({
                description: 'Metadata information of the user who created the deployment.',
              }),
            inspectorUrl: z
              .string()
              .nullable()
              .meta({
                description: 'Vercel URL to inspect the deployment.',
                examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
              }),
            isRollbackCandidate: z
              .boolean()
              .nullable()
              .meta({ description: 'Deployment can be used for instant rollback' })
              .exactOptional(),
            meta: z
              .record(
                z.string(),
                z
                  .string()
                  .meta({
                    description: "An object containing the deployment's metadata",
                    examples: [{ foo: 'bar' }],
                  }),
              )
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the deployment.', examples: ['docs'] }),
            ready: z
              .number()
              .meta({
                description: 'Timestamp of when the deployment got ready.',
                examples: [1609492210000],
              })
              .exactOptional(),
            source: z
              .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
              .meta({ description: 'The source of the deployment.', examples: ['cli'] })
              .exactOptional(),
            state: z
              .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'])
              .meta({ description: 'In which state is the deployment.', examples: ['READY'] })
              .exactOptional(),
            target: z
              .enum(['production', 'staging'])
              .nullable()
              .meta({
                description: 'On which environment has the deployment been deployed to.',
                examples: ['production'],
              })
              .exactOptional(),
            type: z
              .literal('LAMBDAS')
              .meta({ description: 'The type of the deployment.', examples: ['LAMBDAS'] }),
            uid: z
              .string()
              .meta({
                description: 'The unique identifier of the deployment.',
                examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'],
              }),
            url: z
              .string()
              .meta({
                description: 'The URL of the deployment.',
                examples: ['docs-9jaeg38me.vercel.app'],
              }),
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
      z.object({
        id: z.string().meta({ description: 'The unique deployment identifier' }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.array(FileTreeSchema)),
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
      z.object({
        id: z.string().meta({ description: 'The unique deployment identifier' }),
        fileId: z.string().meta({ description: 'The unique file identifier' }),
        teamId: z.string().exactOptional(),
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
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({ uid: z.string() })),
  getV6DomainsDomainConfig: oc
    .route({
      method: 'GET',
      path: '/v6/domains/{domain}/config',
      tags: ['domains'],
      summary: "Get a Domain's configuration",
      description: "Get a Domain's configuration.",
    })
    .input(
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        acceptedChallenges: z
          .array(
            z
              .enum(['dns-01', 'http-01'])
              .meta({ description: 'Which challenge types the domain can use for issuing certs.' }),
          )
          .meta({ description: 'Which challenge types the domain can use for issuing certs.' })
          .exactOptional(),
        configuredBy: z
          .enum(['CNAME', 'A', 'http'])
          .nullable()
          .meta({
            description:
              "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
          })
          .exactOptional(),
        misconfigured: z
          .boolean()
          .meta({
            description:
              'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
          }),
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
      z.object({
        teamId: z.string().exactOptional(),
        cns: z
          .array(z.string())
          .meta({ description: 'The common names the cert should be issued for' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        autoRenew: z.boolean(),
        cns: z.array(z.string()),
        createdAt: z.number(),
        expiresAt: z.number(),
        id: z.string(),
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
      z.object({
        teamId: z.string().exactOptional(),
        ca: z.string().meta({ description: 'The certificate authority' }),
        cert: z.string().meta({ description: 'The certificate' }),
        key: z.string().meta({ description: 'The certificate key' }),
        skipValidation: z
          .boolean()
          .meta({ description: 'Skip validation of the certificate' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        autoRenew: z.boolean(),
        cns: z.array(z.string()),
        createdAt: z.number(),
        expiresAt: z.number(),
        id: z.string(),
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
      z.object({
        id: z.string().meta({ description: 'The cert id' }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        autoRenew: z.boolean(),
        cns: z.array(z.string()),
        createdAt: z.number(),
        expiresAt: z.number(),
        id: z.string(),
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
      z.object({
        id: z.string().meta({ description: 'The cert id to remove' }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  postV8Artifacts: oc
    .route({
      method: 'POST',
      path: '/v8/artifacts',
      tags: ['artifacts'],
      summary: 'Query information about an artifact',
      description: 'Query information about an array of artifacts.',
    })
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        hashes: z.array(z.string()).meta({ description: 'artifact hashes' }),
      }),
    )
    .output(
      z.record(
        z.string(),
        z
          .xor([
            z.object({
              size: z.number(),
              tag: z.string().exactOptional(),
              taskDurationMs: z.number(),
            }),
            z.object({ message: z.string(), name: z.string(), stack: z.string().exactOptional() }),
          ])
          .nullable(),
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
    .input(z.object({ teamId: z.string().exactOptional() })),
  getV8ArtifactsStatus: oc
    .route({
      method: 'GET',
      path: '/v8/artifacts/status',
      tags: ['artifacts'],
      summary: 'Get status of Remote Caching for this principal',
      description:
        'Check the status of Remote Caching for this principal. Returns a JSON-encoded status indicating if Remote Caching is enabled, disabled, or disabled due to usage limits.',
    })
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(z.object({ status: z.enum(['disabled', 'enabled', 'over_limit', 'paused']) })),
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
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .any()
        .meta({
          description: 'An octet stream response that will be piped to the response stream.',
        }),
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
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        urls: z
          .array(z.string())
          .meta({
            description: 'Array of URLs where the artifact was updated',
            examples: [['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          }),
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
      z.object({
        from: z
          .string()
          .meta({ description: 'Query only projects updated after the given timestamp' })
          .exactOptional(),
        gitForkProtection: z
          .enum(['1', '0'])
          .meta({
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            examples: ['1'],
          })
          .exactOptional(),
        limit: z
          .string()
          .meta({ description: 'Limit the number of projects returned' })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Search projects by the name field' })
          .exactOptional(),
        repo: z
          .string()
          .meta({ description: 'Filter results by repo. Also used for project count' })
          .exactOptional(),
        repoId: z
          .string()
          .meta({ description: 'Filter results by Repository ID.' })
          .exactOptional(),
        repoUrl: z
          .string()
          .meta({
            description: 'Filter results by Repository URL.',
            examples: ['https://github.com/vercel/next.js'],
          })
          .exactOptional(),
        excludeRepos: z
          .string()
          .meta({ description: 'Filter results by excluding those projects that belong to a repo' })
          .exactOptional(),
        edgeConfigId: z
          .string()
          .meta({ description: 'Filter results by connected Edge Config ID' })
          .exactOptional(),
        edgeConfigTokenId: z
          .string()
          .meta({ description: 'Filter results by connected Edge Config Token ID' })
          .exactOptional(),
        connectConfigurationId: z
          .string()
          .meta({ description: 'Filter results by linked Connect configuration ID' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        pagination: PaginationSchema,
        projects: z.array(
          z.object({
            accountId: z.string(),
            analytics: z
              .object({
                canceledAt: z.number().nullable(),
                disabledAt: z.number(),
                enabledAt: z.number(),
                id: z.string(),
                paidAt: z.number().exactOptional(),
                sampleRatePercent: z.number().nullable().exactOptional(),
                spendLimitInDollars: z.number().nullable().exactOptional(),
              })
              .exactOptional(),
            autoExposeSystemEnvs: z.boolean().exactOptional(),
            buildCommand: z.string().nullable().exactOptional(),
            commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
            connectConfigurationId: z.string().nullable().exactOptional(),
            createdAt: z.number().exactOptional(),
            devCommand: z.string().nullable().exactOptional(),
            directoryListing: z.boolean(),
            enablePreviewFeedback: z.boolean().nullable().exactOptional(),
            env: z
              .array(
                z.object({
                  configurationId: z.string().nullable().exactOptional(),
                  createdAt: z.number().exactOptional(),
                  createdBy: z.string().nullable().exactOptional(),
                  decrypted: z
                    .boolean()
                    .meta({ description: 'Whether `value` is decrypted.' })
                    .exactOptional(),
                  edgeConfigId: z.string().nullable().exactOptional(),
                  edgeConfigTokenId: z.string().nullable().exactOptional(),
                  gitBranch: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  key: z.string(),
                  target: z
                    .xor([
                      z.array(
                        z.enum(['production', 'preview', 'development', 'preview', 'development']),
                      ),
                      z.enum(['production', 'preview', 'development', 'preview', 'development']),
                    ])
                    .exactOptional(),
                  type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                  updatedAt: z.number().exactOptional(),
                  updatedBy: z.string().nullable().exactOptional(),
                  value: z.string(),
                }),
              )
              .exactOptional(),
            framework: z
              .enum([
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
              ])
              .nullable()
              .exactOptional(),
            gitForkProtection: z.boolean().exactOptional(),
            hasFloatingAliases: z.boolean().exactOptional(),
            id: z.string(),
            installCommand: z.string().nullable().exactOptional(),
            lastRollbackTarget: z
              .object({
                fromDeploymentId: z.string(),
                jobStatus: z.enum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
                requestedAt: z.number(),
                toDeploymentId: z.string(),
              })
              .nullable()
              .exactOptional(),
            latestDeployments: z
              .array(
                z.object({
                  alias: z.array(z.string()).exactOptional(),
                  aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
                  aliasError: z
                    .object({ code: z.string(), message: z.string() })
                    .nullable()
                    .exactOptional(),
                  aliasFinal: z.string().nullable().exactOptional(),
                  automaticAliases: z.array(z.string()).exactOptional(),
                  buildingAt: z.number().exactOptional(),
                  builds: z
                    .array(
                      z.object({
                        dest: z.string().exactOptional(),
                        src: z.string().exactOptional(),
                        use: z.string(),
                      }),
                    )
                    .exactOptional(),
                  checksConclusion: z
                    .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                    .exactOptional(),
                  checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
                  createdAt: z.number(),
                  createdIn: z.string(),
                  creator: z
                    .object({
                      email: z.string(),
                      githubLogin: z.string().exactOptional(),
                      gitlabLogin: z.string().exactOptional(),
                      uid: z.string(),
                      username: z.string(),
                    })
                    .nullable(),
                  deploymentHostname: z.string(),
                  forced: z.boolean().exactOptional(),
                  id: z.string(),
                  meta: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Construct a type with a set of properties K of type T' })
                    .exactOptional(),
                  monorepoManager: z.string().nullable().exactOptional(),
                  name: z.string(),
                  plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
                  previewCommentsEnabled: z
                    .boolean()
                    .meta({
                      description: 'Whether or not preview comments are enabled for the deployment',
                      examples: [false],
                    })
                    .exactOptional(),
                  private: z.boolean(),
                  readyAt: z.number().exactOptional(),
                  readyState: z.enum([
                    'BUILDING',
                    'ERROR',
                    'INITIALIZING',
                    'QUEUED',
                    'READY',
                    'CANCELED',
                  ]),
                  requestedAt: z.number().exactOptional(),
                  target: z.string().nullable().exactOptional(),
                  teamId: z.string().nullable().exactOptional(),
                  type: z.literal('LAMBDAS'),
                  url: z.string(),
                  userId: z.string(),
                  withCache: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            link: z
              .xor([
                z.object({
                  createdAt: z.number().exactOptional(),
                  deployHooks: z.array(
                    z.object({
                      createdAt: z.number().exactOptional(),
                      id: z.string(),
                      name: z.string(),
                      ref: z.string(),
                      url: z.string(),
                    }),
                  ),
                  gitCredentialId: z.string().exactOptional(),
                  org: z.string().exactOptional(),
                  productionBranch: z.string().exactOptional(),
                  repo: z.string().exactOptional(),
                  repoId: z.number().exactOptional(),
                  sourceless: z.boolean().exactOptional(),
                  type: z.literal('github').exactOptional(),
                  updatedAt: z.number().exactOptional(),
                }),
                z.object({
                  createdAt: z.number().exactOptional(),
                  deployHooks: z.array(
                    z.object({
                      createdAt: z.number().exactOptional(),
                      id: z.string(),
                      name: z.string(),
                      ref: z.string(),
                      url: z.string(),
                    }),
                  ),
                  gitCredentialId: z.string().exactOptional(),
                  productionBranch: z.string().exactOptional(),
                  projectId: z.string().exactOptional(),
                  projectName: z.string().exactOptional(),
                  projectNameWithNamespace: z.string().exactOptional(),
                  projectNamespace: z.string().exactOptional(),
                  projectUrl: z.string().exactOptional(),
                  sourceless: z.boolean().exactOptional(),
                  type: z.literal('gitlab').exactOptional(),
                  updatedAt: z.number().exactOptional(),
                }),
                z.object({
                  createdAt: z.number().exactOptional(),
                  deployHooks: z.array(
                    z.object({
                      createdAt: z.number().exactOptional(),
                      id: z.string(),
                      name: z.string(),
                      ref: z.string(),
                      url: z.string(),
                    }),
                  ),
                  gitCredentialId: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  owner: z.string().exactOptional(),
                  productionBranch: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  sourceless: z.boolean().exactOptional(),
                  type: z.literal('bitbucket').exactOptional(),
                  updatedAt: z.number().exactOptional(),
                  uuid: z.string().exactOptional(),
                  workspaceUuid: z.string().exactOptional(),
                }),
              ])
              .exactOptional(),
            live: z.boolean().exactOptional(),
            name: z.string(),
            nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
            outputDirectory: z.string().nullable().exactOptional(),
            passwordProtection: z
              .object({ deploymentType: z.enum(['preview', 'all']) })
              .nullable()
              .exactOptional(),
            permissions: z
              .object({
                Monitoring: z.array(ACLActionSchema).exactOptional(),
                aliasGlobal: z.array(ACLActionSchema).exactOptional(),
                aliasProject: z.array(ACLActionSchema).exactOptional(),
                aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                analytics: z.array(ACLActionSchema).exactOptional(),
                analyticsSampling: z.array(ACLActionSchema).exactOptional(),
                analyticsUsage: z.array(ACLActionSchema).exactOptional(),
                auditLog: z.array(ACLActionSchema).exactOptional(),
                awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
                billingAddress: z.array(ACLActionSchema).exactOptional(),
                billingInformation: z.array(ACLActionSchema).exactOptional(),
                billingInvoice: z.array(ACLActionSchema).exactOptional(),
                billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
                billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
                billingPlan: z.array(ACLActionSchema).exactOptional(),
                billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
                billingTaxId: z.array(ACLActionSchema).exactOptional(),
                cacheArtifact: z.array(ACLActionSchema).exactOptional(),
                cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
                concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
                connect: z.array(ACLActionSchema).exactOptional(),
                connectConfiguration: z.array(ACLActionSchema).exactOptional(),
                connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
                deployment: z.array(ACLActionSchema).exactOptional(),
                deploymentCheck: z.array(ACLActionSchema).exactOptional(),
                deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
                deploymentPreview: z.array(ACLActionSchema).exactOptional(),
                deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
                deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
                deploymentRollback: z.array(ACLActionSchema).exactOptional(),
                domain: z.array(ACLActionSchema).exactOptional(),
                domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
                domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
                domainCertificate: z.array(ACLActionSchema).exactOptional(),
                domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
                domainMove: z.array(ACLActionSchema).exactOptional(),
                domainPurchase: z.array(ACLActionSchema).exactOptional(),
                domainRecord: z.array(ACLActionSchema).exactOptional(),
                domainTransferIn: z.array(ACLActionSchema).exactOptional(),
                edgeConfig: z.array(ACLActionSchema).exactOptional(),
                edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
                edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
                endpointVerification: z.array(ACLActionSchema).exactOptional(),
                event: z.array(ACLActionSchema).exactOptional(),
                fileUpload: z.array(ACLActionSchema).exactOptional(),
                gitRepository: z.array(ACLActionSchema).exactOptional(),
                integration: z.array(ACLActionSchema).exactOptional(),
                integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                integrationConfigurationProjects: z.array(ACLActionSchema).exactOptional(),
                integrationConfigurationTransfer: z.array(ACLActionSchema).exactOptional(),
                integrationVercelConfigurationOverride: z.array(ACLActionSchema).exactOptional(),
                job: z.array(ACLActionSchema).exactOptional(),
                logDrain: z.array(ACLActionSchema).exactOptional(),
                monitoringChart: z.array(ACLActionSchema).exactOptional(),
                monitoringQuery: z.array(ACLActionSchema).exactOptional(),
                notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
                notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
                notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
                notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
                notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
                notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
                notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
                notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
                notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
                notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
                openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
                passwordProtection: z.array(ACLActionSchema).exactOptional(),
                paymentMethod: z.array(ACLActionSchema).exactOptional(),
                permissions: z.array(ACLActionSchema).exactOptional(),
                previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
                proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
                project: z.array(ACLActionSchema).exactOptional(),
                projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
                projectDomain: z.array(ACLActionSchema).exactOptional(),
                projectDomainMove: z.array(ACLActionSchema).exactOptional(),
                projectEnvVars: z.array(ACLActionSchema).exactOptional(),
                projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                projectEnvVarsUnownedByIntegration: z.array(ACLActionSchema).exactOptional(),
                projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                projectLink: z.array(ACLActionSchema).exactOptional(),
                projectMember: z.array(ACLActionSchema).exactOptional(),
                projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
                projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                projectTransfer: z.array(ACLActionSchema).exactOptional(),
                rateLimit: z.array(ACLActionSchema).exactOptional(),
                redis: z.array(ACLActionSchema).exactOptional(),
                remoteCaching: z.array(ACLActionSchema).exactOptional(),
                samlConfig: z.array(ACLActionSchema).exactOptional(),
                secret: z.array(ACLActionSchema).exactOptional(),
                sensitiveEnvironmentVariablePolicy: z.array(ACLActionSchema).exactOptional(),
                sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
                sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
                spendCapState: z.array(ACLActionSchema).exactOptional(),
                supportCase: z.array(ACLActionSchema).exactOptional(),
                supportCaseComment: z.array(ACLActionSchema).exactOptional(),
                team: z.array(ACLActionSchema).exactOptional(),
                teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
                teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
                teamInvite: z.array(ACLActionSchema).exactOptional(),
                teamInviteCode: z.array(ACLActionSchema).exactOptional(),
                teamJoin: z.array(ACLActionSchema).exactOptional(),
                teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
                teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
                token: z.array(ACLActionSchema).exactOptional(),
                usage: z.array(ACLActionSchema).exactOptional(),
                user: z.array(ACLActionSchema).exactOptional(),
                userConnection: z.array(ACLActionSchema).exactOptional(),
                webAnalytics: z.array(ACLActionSchema).exactOptional(),
                webhook: z.array(ACLActionSchema).exactOptional(),
                'webhook-event': z.array(ACLActionSchema).exactOptional(),
              })
              .exactOptional(),
            protectionBypass: z
              .record(z.string(), z.string())
              .meta({ description: 'Construct a type with a set of properties K of type T' })
              .exactOptional(),
            publicSource: z.boolean().nullable().exactOptional(),
            rootDirectory: z.string().nullable().exactOptional(),
            serverlessFunctionRegion: z.string().nullable().exactOptional(),
            skipGitConnectDuringLink: z.boolean().exactOptional(),
            sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
            ssoProtection: z
              .object({ deploymentType: z.enum(['preview', 'all']) })
              .nullable()
              .exactOptional(),
            targets: z
              .record(
                z.string(),
                z
                  .string()
                  .meta({
                    description: "An object containing the deployment's metadata",
                    examples: [{ foo: 'bar' }],
                  }),
              )
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              })
              .exactOptional(),
            transferCompletedAt: z.number().exactOptional(),
            transferStartedAt: z.number().exactOptional(),
            transferToAccountId: z.string().exactOptional(),
            transferredFromAccountId: z.string().exactOptional(),
            updatedAt: z.number().exactOptional(),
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
      z.object({
        teamId: z.string().exactOptional(),
        buildCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        commandForIgnoringBuildStep: z.string().max(256).nullable().exactOptional(),
        devCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        environmentVariables: z
          .array(
            z.object({
              gitBranch: z
                .string()
                .max(250)
                .meta({
                  description: 'The git branch of the environment variable',
                  examples: ['feature-1'],
                })
                .exactOptional(),
              key: z.string().meta({ description: 'Name of the ENV variable' }),
              target: z
                .xor([
                  z.enum([
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ]),
                  z.array(
                    z.enum([
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                    ]),
                  ),
                ])
                .meta({
                  description:
                    'Deployment Target or Targets in which the ENV variable will be used',
                }),
              type: z
                .enum(['system', 'secret', 'encrypted', 'plain'])
                .meta({ description: 'Type of the ENV variable' })
                .exactOptional(),
              value: z.string().meta({ description: 'Value for the ENV variable' }),
            }),
          )
          .meta({ description: 'Collection of ENV Variables the Project will use' })
          .exactOptional(),
        framework: z
          .union([
            z.literal(null),
            z.literal('blitzjs'),
            z.literal('nextjs'),
            z.literal('gatsby'),
            z.literal('remix'),
            z.literal('astro'),
            z.literal('hexo'),
            z.literal('eleventy'),
            z.literal('docusaurus-2'),
            z.literal('docusaurus'),
            z.literal('preact'),
            z.literal('solidstart'),
            z.literal('dojo'),
            z.literal('ember'),
            z.literal('vue'),
            z.literal('scully'),
            z.literal('ionic-angular'),
            z.literal('angular'),
            z.literal('polymer'),
            z.literal('svelte'),
            z.literal('sveltekit'),
            z.literal('sveltekit-1'),
            z.literal('ionic-react'),
            z.literal('create-react-app'),
            z.literal('gridsome'),
            z.literal('umijs'),
            z.literal('sapper'),
            z.literal('saber'),
            z.literal('stencil'),
            z.literal('nuxtjs'),
            z.literal('redwoodjs'),
            z.literal('hugo'),
            z.literal('jekyll'),
            z.literal('brunch'),
            z.literal('middleman'),
            z.literal('zola'),
            z.literal('hydrogen'),
            z.literal('vite'),
            z.literal('vitepress'),
            z.literal('vuepress'),
            z.literal('parcel'),
            z.literal('sanity'),
          ])
          .meta({
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          })
          .exactOptional(),
        gitRepository: z
          .object({
            repo: z
              .string()
              .meta({
                description: 'The name of the git repository. For example: \\"vercel/next.js\\"',
              }),
            type: z
              .enum(['github', 'gitlab', 'bitbucket'])
              .meta({ description: 'The Git Provider of the repository' }),
          })
          .meta({
            description:
              'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
          })
          .exactOptional(),
        installCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .max(100)
          .meta({ description: 'The desired name for the project', examples: ['a-project-name'] }),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        publicSource: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
          })
          .exactOptional(),
        rootDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          })
          .exactOptional(),
        serverlessFunctionRegion: z
          .string()
          .max(4)
          .nullable()
          .meta({ description: 'The region to deploy Serverless Functions in this project' })
          .exactOptional(),
        skipGitConnectDuringLink: z
          .boolean()
          .meta({
            description:
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accountId: z.string(),
        analytics: z
          .object({
            canceledAt: z.number().nullable(),
            disabledAt: z.number(),
            enabledAt: z.number(),
            id: z.string(),
            paidAt: z.number().exactOptional(),
            sampleRatePercent: z.number().nullable().exactOptional(),
            spendLimitInDollars: z.number().nullable().exactOptional(),
          })
          .exactOptional(),
        autoExposeSystemEnvs: z.boolean().exactOptional(),
        buildCommand: z.string().nullable().exactOptional(),
        commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
        connectConfigurationId: z.string().nullable().exactOptional(),
        createdAt: z.number().exactOptional(),
        devCommand: z.string().nullable().exactOptional(),
        directoryListing: z.boolean(),
        enablePreviewFeedback: z.boolean().nullable().exactOptional(),
        env: z
          .array(
            z.object({
              configurationId: z.string().nullable().exactOptional(),
              createdAt: z.number().exactOptional(),
              createdBy: z.string().nullable().exactOptional(),
              decrypted: z
                .boolean()
                .meta({ description: 'Whether `value` is decrypted.' })
                .exactOptional(),
              edgeConfigId: z.string().nullable().exactOptional(),
              edgeConfigTokenId: z.string().nullable().exactOptional(),
              gitBranch: z.string().exactOptional(),
              id: z.string().exactOptional(),
              key: z.string(),
              target: z
                .xor([
                  z.array(
                    z.enum(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  z.enum(['production', 'preview', 'development', 'preview', 'development']),
                ])
                .exactOptional(),
              type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: z.number().exactOptional(),
              updatedBy: z.string().nullable().exactOptional(),
              value: z.string(),
            }),
          )
          .exactOptional(),
        framework: z
          .enum([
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
          ])
          .nullable()
          .exactOptional(),
        gitForkProtection: z.boolean().exactOptional(),
        hasFloatingAliases: z.boolean().exactOptional(),
        id: z.string(),
        installCommand: z.string().nullable().exactOptional(),
        lastRollbackTarget: z
          .object({
            fromDeploymentId: z.string(),
            jobStatus: z.enum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
            requestedAt: z.number(),
            toDeploymentId: z.string(),
          })
          .nullable()
          .exactOptional(),
        latestDeployments: z
          .array(
            z.object({
              alias: z.array(z.string()).exactOptional(),
              aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
              aliasError: z
                .object({ code: z.string(), message: z.string() })
                .nullable()
                .exactOptional(),
              aliasFinal: z.string().nullable().exactOptional(),
              automaticAliases: z.array(z.string()).exactOptional(),
              buildingAt: z.number().exactOptional(),
              builds: z
                .array(
                  z.object({
                    dest: z.string().exactOptional(),
                    src: z.string().exactOptional(),
                    use: z.string(),
                  }),
                )
                .exactOptional(),
              checksConclusion: z
                .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                .exactOptional(),
              checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
              createdAt: z.number(),
              createdIn: z.string(),
              creator: z
                .object({
                  email: z.string(),
                  githubLogin: z.string().exactOptional(),
                  gitlabLogin: z.string().exactOptional(),
                  uid: z.string(),
                  username: z.string(),
                })
                .nullable(),
              deploymentHostname: z.string(),
              forced: z.boolean().exactOptional(),
              id: z.string(),
              meta: z
                .record(z.string(), z.string())
                .meta({ description: 'Construct a type with a set of properties K of type T' })
                .exactOptional(),
              monorepoManager: z.string().nullable().exactOptional(),
              name: z.string(),
              plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
              previewCommentsEnabled: z
                .boolean()
                .meta({
                  description: 'Whether or not preview comments are enabled for the deployment',
                  examples: [false],
                })
                .exactOptional(),
              private: z.boolean(),
              readyAt: z.number().exactOptional(),
              readyState: z.enum([
                'BUILDING',
                'ERROR',
                'INITIALIZING',
                'QUEUED',
                'READY',
                'CANCELED',
              ]),
              requestedAt: z.number().exactOptional(),
              target: z.string().nullable().exactOptional(),
              teamId: z.string().nullable().exactOptional(),
              type: z.literal('LAMBDAS'),
              url: z.string(),
              userId: z.string(),
              withCache: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        link: z
          .xor([
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              org: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              repo: z.string().exactOptional(),
              repoId: z.number().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('github').exactOptional(),
              updatedAt: z.number().exactOptional(),
            }),
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              projectId: z.string().exactOptional(),
              projectName: z.string().exactOptional(),
              projectNameWithNamespace: z.string().exactOptional(),
              projectNamespace: z.string().exactOptional(),
              projectUrl: z.string().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('gitlab').exactOptional(),
              updatedAt: z.number().exactOptional(),
            }),
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              name: z.string().exactOptional(),
              owner: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('bitbucket').exactOptional(),
              updatedAt: z.number().exactOptional(),
              uuid: z.string().exactOptional(),
              workspaceUuid: z.string().exactOptional(),
            }),
          ])
          .exactOptional(),
        live: z.boolean().exactOptional(),
        name: z.string(),
        nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
        outputDirectory: z.string().nullable().exactOptional(),
        passwordProtection: z
          .object({ deploymentType: z.enum(['preview', 'all']) })
          .nullable()
          .exactOptional(),
        permissions: z
          .object({
            Monitoring: z.array(ACLActionSchema).exactOptional(),
            aliasGlobal: z.array(ACLActionSchema).exactOptional(),
            aliasProject: z.array(ACLActionSchema).exactOptional(),
            aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
            analytics: z.array(ACLActionSchema).exactOptional(),
            analyticsSampling: z.array(ACLActionSchema).exactOptional(),
            analyticsUsage: z.array(ACLActionSchema).exactOptional(),
            auditLog: z.array(ACLActionSchema).exactOptional(),
            awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
            billingAddress: z.array(ACLActionSchema).exactOptional(),
            billingInformation: z.array(ACLActionSchema).exactOptional(),
            billingInvoice: z.array(ACLActionSchema).exactOptional(),
            billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
            billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
            billingPlan: z.array(ACLActionSchema).exactOptional(),
            billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
            billingTaxId: z.array(ACLActionSchema).exactOptional(),
            cacheArtifact: z.array(ACLActionSchema).exactOptional(),
            cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
            concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
            connect: z.array(ACLActionSchema).exactOptional(),
            connectConfiguration: z.array(ACLActionSchema).exactOptional(),
            connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
            deployment: z.array(ACLActionSchema).exactOptional(),
            deploymentCheck: z.array(ACLActionSchema).exactOptional(),
            deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
            deploymentPreview: z.array(ACLActionSchema).exactOptional(),
            deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
            deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
            deploymentRollback: z.array(ACLActionSchema).exactOptional(),
            domain: z.array(ACLActionSchema).exactOptional(),
            domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
            domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
            domainCertificate: z.array(ACLActionSchema).exactOptional(),
            domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
            domainMove: z.array(ACLActionSchema).exactOptional(),
            domainPurchase: z.array(ACLActionSchema).exactOptional(),
            domainRecord: z.array(ACLActionSchema).exactOptional(),
            domainTransferIn: z.array(ACLActionSchema).exactOptional(),
            edgeConfig: z.array(ACLActionSchema).exactOptional(),
            edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
            edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
            endpointVerification: z.array(ACLActionSchema).exactOptional(),
            event: z.array(ACLActionSchema).exactOptional(),
            fileUpload: z.array(ACLActionSchema).exactOptional(),
            gitRepository: z.array(ACLActionSchema).exactOptional(),
            integration: z.array(ACLActionSchema).exactOptional(),
            integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
            integrationConfigurationProjects: z.array(ACLActionSchema).exactOptional(),
            integrationConfigurationTransfer: z.array(ACLActionSchema).exactOptional(),
            integrationVercelConfigurationOverride: z.array(ACLActionSchema).exactOptional(),
            job: z.array(ACLActionSchema).exactOptional(),
            logDrain: z.array(ACLActionSchema).exactOptional(),
            monitoringChart: z.array(ACLActionSchema).exactOptional(),
            monitoringQuery: z.array(ACLActionSchema).exactOptional(),
            notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
            notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
            notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
            notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
            notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
            notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
            notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
            notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
            notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
            notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
            openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
            passwordProtection: z.array(ACLActionSchema).exactOptional(),
            paymentMethod: z.array(ACLActionSchema).exactOptional(),
            permissions: z.array(ACLActionSchema).exactOptional(),
            previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
            proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
            project: z.array(ACLActionSchema).exactOptional(),
            projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
            projectDomain: z.array(ACLActionSchema).exactOptional(),
            projectDomainMove: z.array(ACLActionSchema).exactOptional(),
            projectEnvVars: z.array(ACLActionSchema).exactOptional(),
            projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
            projectEnvVarsUnownedByIntegration: z.array(ACLActionSchema).exactOptional(),
            projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
            projectLink: z.array(ACLActionSchema).exactOptional(),
            projectMember: z.array(ACLActionSchema).exactOptional(),
            projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
            projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
            projectTransfer: z.array(ACLActionSchema).exactOptional(),
            rateLimit: z.array(ACLActionSchema).exactOptional(),
            redis: z.array(ACLActionSchema).exactOptional(),
            remoteCaching: z.array(ACLActionSchema).exactOptional(),
            samlConfig: z.array(ACLActionSchema).exactOptional(),
            secret: z.array(ACLActionSchema).exactOptional(),
            sensitiveEnvironmentVariablePolicy: z.array(ACLActionSchema).exactOptional(),
            sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
            sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
            spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
            spendCapState: z.array(ACLActionSchema).exactOptional(),
            supportCase: z.array(ACLActionSchema).exactOptional(),
            supportCaseComment: z.array(ACLActionSchema).exactOptional(),
            team: z.array(ACLActionSchema).exactOptional(),
            teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
            teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
            teamInvite: z.array(ACLActionSchema).exactOptional(),
            teamInviteCode: z.array(ACLActionSchema).exactOptional(),
            teamJoin: z.array(ACLActionSchema).exactOptional(),
            teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
            teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
            token: z.array(ACLActionSchema).exactOptional(),
            usage: z.array(ACLActionSchema).exactOptional(),
            user: z.array(ACLActionSchema).exactOptional(),
            userConnection: z.array(ACLActionSchema).exactOptional(),
            webAnalytics: z.array(ACLActionSchema).exactOptional(),
            webhook: z.array(ACLActionSchema).exactOptional(),
            'webhook-event': z.array(ACLActionSchema).exactOptional(),
          })
          .exactOptional(),
        protectionBypass: z
          .record(z.string(), z.string())
          .meta({ description: 'Construct a type with a set of properties K of type T' })
          .exactOptional(),
        publicSource: z.boolean().nullable().exactOptional(),
        rootDirectory: z.string().nullable().exactOptional(),
        serverlessFunctionRegion: z.string().nullable().exactOptional(),
        skipGitConnectDuringLink: z.boolean().exactOptional(),
        sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
        ssoProtection: z
          .object({ deploymentType: z.enum(['preview', 'all']) })
          .nullable()
          .exactOptional(),
        targets: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              }),
          )
          .meta({
            description: "An object containing the deployment's metadata",
            examples: [{ foo: 'bar' }],
          })
          .exactOptional(),
        transferCompletedAt: z.number().exactOptional(),
        transferStartedAt: z.number().exactOptional(),
        transferToAccountId: z.string().exactOptional(),
        transferredFromAccountId: z.string().exactOptional(),
        updatedAt: z.number().exactOptional(),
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
      z.object({
        idOrName: z
          .union([z.string(), z.stringbool()])
          .meta({ description: 'The unique project identifier or the project name' }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        accountId: z.string(),
        analytics: z
          .object({
            canceledAt: z.number().nullable(),
            disabledAt: z.number(),
            enabledAt: z.number(),
            id: z.string(),
            paidAt: z.number().exactOptional(),
            sampleRatePercent: z.number().nullable().exactOptional(),
            spendLimitInDollars: z.number().nullable().exactOptional(),
          })
          .exactOptional(),
        autoExposeSystemEnvs: z.boolean().exactOptional(),
        buildCommand: z.string().nullable().exactOptional(),
        commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
        connectConfigurationId: z.string().nullable().exactOptional(),
        createdAt: z.number().exactOptional(),
        devCommand: z.string().nullable().exactOptional(),
        directoryListing: z.boolean(),
        enablePreviewFeedback: z.boolean().nullable().exactOptional(),
        env: z
          .array(
            z.object({
              configurationId: z.string().nullable().exactOptional(),
              createdAt: z.number().exactOptional(),
              createdBy: z.string().nullable().exactOptional(),
              decrypted: z
                .boolean()
                .meta({ description: 'Whether `value` is decrypted.' })
                .exactOptional(),
              edgeConfigId: z.string().nullable().exactOptional(),
              edgeConfigTokenId: z.string().nullable().exactOptional(),
              gitBranch: z.string().exactOptional(),
              id: z.string().exactOptional(),
              key: z.string(),
              target: z
                .xor([
                  z.array(
                    z.enum(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  z.enum(['production', 'preview', 'development', 'preview', 'development']),
                ])
                .exactOptional(),
              type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: z.number().exactOptional(),
              updatedBy: z.string().nullable().exactOptional(),
              value: z.string(),
            }),
          )
          .exactOptional(),
        framework: z
          .enum([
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
          ])
          .nullable()
          .exactOptional(),
        gitForkProtection: z.boolean().exactOptional(),
        hasFloatingAliases: z.boolean().exactOptional(),
        id: z.string(),
        installCommand: z.string().nullable().exactOptional(),
        lastRollbackTarget: z
          .object({
            fromDeploymentId: z.string(),
            jobStatus: z.enum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
            requestedAt: z.number(),
            toDeploymentId: z.string(),
          })
          .nullable()
          .exactOptional(),
        latestDeployments: z
          .array(
            z.object({
              alias: z.array(z.string()).exactOptional(),
              aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
              aliasError: z
                .object({ code: z.string(), message: z.string() })
                .nullable()
                .exactOptional(),
              aliasFinal: z.string().nullable().exactOptional(),
              automaticAliases: z.array(z.string()).exactOptional(),
              buildingAt: z.number().exactOptional(),
              builds: z
                .array(
                  z.object({
                    dest: z.string().exactOptional(),
                    src: z.string().exactOptional(),
                    use: z.string(),
                  }),
                )
                .exactOptional(),
              checksConclusion: z
                .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                .exactOptional(),
              checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
              createdAt: z.number(),
              createdIn: z.string(),
              creator: z
                .object({
                  email: z.string(),
                  githubLogin: z.string().exactOptional(),
                  gitlabLogin: z.string().exactOptional(),
                  uid: z.string(),
                  username: z.string(),
                })
                .nullable(),
              deploymentHostname: z.string(),
              forced: z.boolean().exactOptional(),
              id: z.string(),
              meta: z
                .record(z.string(), z.string())
                .meta({ description: 'Construct a type with a set of properties K of type T' })
                .exactOptional(),
              monorepoManager: z.string().nullable().exactOptional(),
              name: z.string(),
              plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
              previewCommentsEnabled: z
                .boolean()
                .meta({
                  description: 'Whether or not preview comments are enabled for the deployment',
                  examples: [false],
                })
                .exactOptional(),
              private: z.boolean(),
              readyAt: z.number().exactOptional(),
              readyState: z.enum([
                'BUILDING',
                'ERROR',
                'INITIALIZING',
                'QUEUED',
                'READY',
                'CANCELED',
              ]),
              requestedAt: z.number().exactOptional(),
              target: z.string().nullable().exactOptional(),
              teamId: z.string().nullable().exactOptional(),
              type: z.literal('LAMBDAS'),
              url: z.string(),
              userId: z.string(),
              withCache: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        link: z
          .xor([
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              org: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              repo: z.string().exactOptional(),
              repoId: z.number().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('github').exactOptional(),
              updatedAt: z.number().exactOptional(),
            }),
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              projectId: z.string().exactOptional(),
              projectName: z.string().exactOptional(),
              projectNameWithNamespace: z.string().exactOptional(),
              projectNamespace: z.string().exactOptional(),
              projectUrl: z.string().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('gitlab').exactOptional(),
              updatedAt: z.number().exactOptional(),
            }),
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              name: z.string().exactOptional(),
              owner: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('bitbucket').exactOptional(),
              updatedAt: z.number().exactOptional(),
              uuid: z.string().exactOptional(),
              workspaceUuid: z.string().exactOptional(),
            }),
          ])
          .exactOptional(),
        live: z.boolean().exactOptional(),
        name: z.string(),
        nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
        outputDirectory: z.string().nullable().exactOptional(),
        passwordProtection: z
          .object({ deploymentType: z.enum(['preview', 'all']) })
          .nullable()
          .exactOptional(),
        permissions: z
          .object({
            Monitoring: z.array(ACLActionSchema).exactOptional(),
            aliasGlobal: z.array(ACLActionSchema).exactOptional(),
            aliasProject: z.array(ACLActionSchema).exactOptional(),
            aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
            analytics: z.array(ACLActionSchema).exactOptional(),
            analyticsSampling: z.array(ACLActionSchema).exactOptional(),
            analyticsUsage: z.array(ACLActionSchema).exactOptional(),
            auditLog: z.array(ACLActionSchema).exactOptional(),
            awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
            billingAddress: z.array(ACLActionSchema).exactOptional(),
            billingInformation: z.array(ACLActionSchema).exactOptional(),
            billingInvoice: z.array(ACLActionSchema).exactOptional(),
            billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
            billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
            billingPlan: z.array(ACLActionSchema).exactOptional(),
            billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
            billingTaxId: z.array(ACLActionSchema).exactOptional(),
            cacheArtifact: z.array(ACLActionSchema).exactOptional(),
            cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
            concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
            connect: z.array(ACLActionSchema).exactOptional(),
            connectConfiguration: z.array(ACLActionSchema).exactOptional(),
            connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
            deployment: z.array(ACLActionSchema).exactOptional(),
            deploymentCheck: z.array(ACLActionSchema).exactOptional(),
            deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
            deploymentPreview: z.array(ACLActionSchema).exactOptional(),
            deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
            deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
            deploymentRollback: z.array(ACLActionSchema).exactOptional(),
            domain: z.array(ACLActionSchema).exactOptional(),
            domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
            domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
            domainCertificate: z.array(ACLActionSchema).exactOptional(),
            domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
            domainMove: z.array(ACLActionSchema).exactOptional(),
            domainPurchase: z.array(ACLActionSchema).exactOptional(),
            domainRecord: z.array(ACLActionSchema).exactOptional(),
            domainTransferIn: z.array(ACLActionSchema).exactOptional(),
            edgeConfig: z.array(ACLActionSchema).exactOptional(),
            edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
            edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
            endpointVerification: z.array(ACLActionSchema).exactOptional(),
            event: z.array(ACLActionSchema).exactOptional(),
            fileUpload: z.array(ACLActionSchema).exactOptional(),
            gitRepository: z.array(ACLActionSchema).exactOptional(),
            integration: z.array(ACLActionSchema).exactOptional(),
            integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
            integrationConfigurationProjects: z.array(ACLActionSchema).exactOptional(),
            integrationConfigurationTransfer: z.array(ACLActionSchema).exactOptional(),
            integrationVercelConfigurationOverride: z.array(ACLActionSchema).exactOptional(),
            job: z.array(ACLActionSchema).exactOptional(),
            logDrain: z.array(ACLActionSchema).exactOptional(),
            monitoringChart: z.array(ACLActionSchema).exactOptional(),
            monitoringQuery: z.array(ACLActionSchema).exactOptional(),
            notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
            notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
            notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
            notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
            notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
            notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
            notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
            notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
            notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
            notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
            openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
            passwordProtection: z.array(ACLActionSchema).exactOptional(),
            paymentMethod: z.array(ACLActionSchema).exactOptional(),
            permissions: z.array(ACLActionSchema).exactOptional(),
            previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
            proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
            project: z.array(ACLActionSchema).exactOptional(),
            projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
            projectDomain: z.array(ACLActionSchema).exactOptional(),
            projectDomainMove: z.array(ACLActionSchema).exactOptional(),
            projectEnvVars: z.array(ACLActionSchema).exactOptional(),
            projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
            projectEnvVarsUnownedByIntegration: z.array(ACLActionSchema).exactOptional(),
            projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
            projectLink: z.array(ACLActionSchema).exactOptional(),
            projectMember: z.array(ACLActionSchema).exactOptional(),
            projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
            projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
            projectTransfer: z.array(ACLActionSchema).exactOptional(),
            rateLimit: z.array(ACLActionSchema).exactOptional(),
            redis: z.array(ACLActionSchema).exactOptional(),
            remoteCaching: z.array(ACLActionSchema).exactOptional(),
            samlConfig: z.array(ACLActionSchema).exactOptional(),
            secret: z.array(ACLActionSchema).exactOptional(),
            sensitiveEnvironmentVariablePolicy: z.array(ACLActionSchema).exactOptional(),
            sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
            sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
            spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
            spendCapState: z.array(ACLActionSchema).exactOptional(),
            supportCase: z.array(ACLActionSchema).exactOptional(),
            supportCaseComment: z.array(ACLActionSchema).exactOptional(),
            team: z.array(ACLActionSchema).exactOptional(),
            teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
            teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
            teamInvite: z.array(ACLActionSchema).exactOptional(),
            teamInviteCode: z.array(ACLActionSchema).exactOptional(),
            teamJoin: z.array(ACLActionSchema).exactOptional(),
            teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
            teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
            token: z.array(ACLActionSchema).exactOptional(),
            usage: z.array(ACLActionSchema).exactOptional(),
            user: z.array(ACLActionSchema).exactOptional(),
            userConnection: z.array(ACLActionSchema).exactOptional(),
            webAnalytics: z.array(ACLActionSchema).exactOptional(),
            webhook: z.array(ACLActionSchema).exactOptional(),
            'webhook-event': z.array(ACLActionSchema).exactOptional(),
          })
          .exactOptional(),
        protectionBypass: z
          .record(z.string(), z.string())
          .meta({ description: 'Construct a type with a set of properties K of type T' })
          .exactOptional(),
        publicSource: z.boolean().nullable().exactOptional(),
        rootDirectory: z.string().nullable().exactOptional(),
        serverlessFunctionRegion: z.string().nullable().exactOptional(),
        skipGitConnectDuringLink: z.boolean().exactOptional(),
        sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
        ssoProtection: z
          .object({ deploymentType: z.enum(['preview', 'all']) })
          .nullable()
          .exactOptional(),
        targets: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              }),
          )
          .meta({
            description: "An object containing the deployment's metadata",
            examples: [{ foo: 'bar' }],
          })
          .exactOptional(),
        transferCompletedAt: z.number().exactOptional(),
        transferStartedAt: z.number().exactOptional(),
        transferToAccountId: z.string().exactOptional(),
        transferredFromAccountId: z.string().exactOptional(),
        updatedAt: z.number().exactOptional(),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        teamId: z.string().exactOptional(),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        teamId: z.string().exactOptional(),
        autoExposeSystemEnvs: z.boolean().exactOptional(),
        buildCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        commandForIgnoringBuildStep: z.string().max(256).nullable().exactOptional(),
        devCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        directoryListing: z.boolean().exactOptional(),
        enablePreviewFeedback: z
          .boolean()
          .nullable()
          .meta({ description: 'Opt-in to Preview comments on the project level' })
          .exactOptional(),
        framework: z
          .enum([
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
          ])
          .nullable()
          .meta({
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          })
          .exactOptional(),
        gitForkProtection: z
          .boolean()
          .meta({
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
          })
          .exactOptional(),
        installCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .max(100)
          .meta({ description: 'The desired name for the project', examples: ['a-project-name'] })
          .exactOptional(),
        nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']).exactOptional(),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        passwordProtection: z
          .strictObject({
            deploymentType: z
              .enum(['all', 'preview'])
              .meta({
                description:
                  'Specify if the password will apply to every Deployment Target or just Preview',
              }),
            password: z
              .string()
              .max(72)
              .nullable()
              .meta({
                description: 'The password that will be used to protect Project Deployments',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Allows to protect project deployments with a password' })
          .exactOptional(),
        publicSource: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
          })
          .exactOptional(),
        rootDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          })
          .exactOptional(),
        serverlessFunctionRegion: z
          .string()
          .max(4)
          .nullable()
          .meta({ description: 'The region to deploy Serverless Functions in this project' })
          .exactOptional(),
        skipGitConnectDuringLink: z
          .boolean()
          .meta({
            description:
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            deprecated: true,
          })
          .exactOptional(),
        sourceFilesOutsideRootDirectory: z
          .boolean()
          .meta({
            description: 'Indicates if there are source files outside of the root directory',
          })
          .exactOptional(),
        ssoProtection: z
          .strictObject({
            deploymentType: z
              .enum(['all', 'preview'])
              .default('preview')
              .meta({
                description:
                  'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
              }),
          })
          .nullable()
          .meta({
            description:
              'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accountId: z.string(),
        analytics: z
          .object({
            canceledAt: z.number().nullable(),
            disabledAt: z.number(),
            enabledAt: z.number(),
            id: z.string(),
            paidAt: z.number().exactOptional(),
            sampleRatePercent: z.number().nullable().exactOptional(),
            spendLimitInDollars: z.number().nullable().exactOptional(),
          })
          .exactOptional(),
        autoExposeSystemEnvs: z.boolean().exactOptional(),
        buildCommand: z.string().nullable().exactOptional(),
        commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
        connectConfigurationId: z.string().nullable().exactOptional(),
        createdAt: z.number().exactOptional(),
        devCommand: z.string().nullable().exactOptional(),
        directoryListing: z.boolean(),
        enablePreviewFeedback: z.boolean().nullable().exactOptional(),
        env: z
          .array(
            z.object({
              configurationId: z.string().nullable().exactOptional(),
              createdAt: z.number().exactOptional(),
              createdBy: z.string().nullable().exactOptional(),
              decrypted: z
                .boolean()
                .meta({ description: 'Whether `value` is decrypted.' })
                .exactOptional(),
              edgeConfigId: z.string().nullable().exactOptional(),
              edgeConfigTokenId: z.string().nullable().exactOptional(),
              gitBranch: z.string().exactOptional(),
              id: z.string().exactOptional(),
              key: z.string(),
              target: z
                .xor([
                  z.array(
                    z.enum(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  z.enum(['production', 'preview', 'development', 'preview', 'development']),
                ])
                .exactOptional(),
              type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: z.number().exactOptional(),
              updatedBy: z.string().nullable().exactOptional(),
              value: z.string(),
            }),
          )
          .exactOptional(),
        framework: z
          .enum([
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
          ])
          .nullable()
          .exactOptional(),
        gitForkProtection: z.boolean().exactOptional(),
        hasFloatingAliases: z.boolean().exactOptional(),
        id: z.string(),
        installCommand: z.string().nullable().exactOptional(),
        lastRollbackTarget: z
          .object({
            fromDeploymentId: z.string(),
            jobStatus: z.enum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
            requestedAt: z.number(),
            toDeploymentId: z.string(),
          })
          .nullable()
          .exactOptional(),
        latestDeployments: z
          .array(
            z.object({
              alias: z.array(z.string()).exactOptional(),
              aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
              aliasError: z
                .object({ code: z.string(), message: z.string() })
                .nullable()
                .exactOptional(),
              aliasFinal: z.string().nullable().exactOptional(),
              automaticAliases: z.array(z.string()).exactOptional(),
              buildingAt: z.number().exactOptional(),
              builds: z
                .array(
                  z.object({
                    dest: z.string().exactOptional(),
                    src: z.string().exactOptional(),
                    use: z.string(),
                  }),
                )
                .exactOptional(),
              checksConclusion: z
                .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                .exactOptional(),
              checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
              createdAt: z.number(),
              createdIn: z.string(),
              creator: z
                .object({
                  email: z.string(),
                  githubLogin: z.string().exactOptional(),
                  gitlabLogin: z.string().exactOptional(),
                  uid: z.string(),
                  username: z.string(),
                })
                .nullable(),
              deploymentHostname: z.string(),
              forced: z.boolean().exactOptional(),
              id: z.string(),
              meta: z
                .record(z.string(), z.string())
                .meta({ description: 'Construct a type with a set of properties K of type T' })
                .exactOptional(),
              monorepoManager: z.string().nullable().exactOptional(),
              name: z.string(),
              plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
              previewCommentsEnabled: z
                .boolean()
                .meta({
                  description: 'Whether or not preview comments are enabled for the deployment',
                  examples: [false],
                })
                .exactOptional(),
              private: z.boolean(),
              readyAt: z.number().exactOptional(),
              readyState: z.enum([
                'BUILDING',
                'ERROR',
                'INITIALIZING',
                'QUEUED',
                'READY',
                'CANCELED',
              ]),
              requestedAt: z.number().exactOptional(),
              target: z.string().nullable().exactOptional(),
              teamId: z.string().nullable().exactOptional(),
              type: z.literal('LAMBDAS'),
              url: z.string(),
              userId: z.string(),
              withCache: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        link: z
          .xor([
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              org: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              repo: z.string().exactOptional(),
              repoId: z.number().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('github').exactOptional(),
              updatedAt: z.number().exactOptional(),
            }),
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              projectId: z.string().exactOptional(),
              projectName: z.string().exactOptional(),
              projectNameWithNamespace: z.string().exactOptional(),
              projectNamespace: z.string().exactOptional(),
              projectUrl: z.string().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('gitlab').exactOptional(),
              updatedAt: z.number().exactOptional(),
            }),
            z.object({
              createdAt: z.number().exactOptional(),
              deployHooks: z.array(
                z.object({
                  createdAt: z.number().exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  ref: z.string(),
                  url: z.string(),
                }),
              ),
              gitCredentialId: z.string().exactOptional(),
              name: z.string().exactOptional(),
              owner: z.string().exactOptional(),
              productionBranch: z.string().exactOptional(),
              slug: z.string().exactOptional(),
              sourceless: z.boolean().exactOptional(),
              type: z.literal('bitbucket').exactOptional(),
              updatedAt: z.number().exactOptional(),
              uuid: z.string().exactOptional(),
              workspaceUuid: z.string().exactOptional(),
            }),
          ])
          .exactOptional(),
        live: z.boolean().exactOptional(),
        name: z.string(),
        nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
        outputDirectory: z.string().nullable().exactOptional(),
        passwordProtection: z
          .object({ deploymentType: z.enum(['all', 'preview']) })
          .nullable()
          .exactOptional(),
        permissions: z
          .object({
            Monitoring: z.array(ACLActionSchema).exactOptional(),
            aliasGlobal: z.array(ACLActionSchema).exactOptional(),
            aliasProject: z.array(ACLActionSchema).exactOptional(),
            aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
            analytics: z.array(ACLActionSchema).exactOptional(),
            analyticsSampling: z.array(ACLActionSchema).exactOptional(),
            analyticsUsage: z.array(ACLActionSchema).exactOptional(),
            auditLog: z.array(ACLActionSchema).exactOptional(),
            awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
            billingAddress: z.array(ACLActionSchema).exactOptional(),
            billingInformation: z.array(ACLActionSchema).exactOptional(),
            billingInvoice: z.array(ACLActionSchema).exactOptional(),
            billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
            billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
            billingPlan: z.array(ACLActionSchema).exactOptional(),
            billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
            billingTaxId: z.array(ACLActionSchema).exactOptional(),
            cacheArtifact: z.array(ACLActionSchema).exactOptional(),
            cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
            concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
            connect: z.array(ACLActionSchema).exactOptional(),
            connectConfiguration: z.array(ACLActionSchema).exactOptional(),
            connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
            deployment: z.array(ACLActionSchema).exactOptional(),
            deploymentCheck: z.array(ACLActionSchema).exactOptional(),
            deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
            deploymentPreview: z.array(ACLActionSchema).exactOptional(),
            deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
            deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
            deploymentRollback: z.array(ACLActionSchema).exactOptional(),
            domain: z.array(ACLActionSchema).exactOptional(),
            domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
            domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
            domainCertificate: z.array(ACLActionSchema).exactOptional(),
            domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
            domainMove: z.array(ACLActionSchema).exactOptional(),
            domainPurchase: z.array(ACLActionSchema).exactOptional(),
            domainRecord: z.array(ACLActionSchema).exactOptional(),
            domainTransferIn: z.array(ACLActionSchema).exactOptional(),
            edgeConfig: z.array(ACLActionSchema).exactOptional(),
            edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
            edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
            endpointVerification: z.array(ACLActionSchema).exactOptional(),
            event: z.array(ACLActionSchema).exactOptional(),
            fileUpload: z.array(ACLActionSchema).exactOptional(),
            gitRepository: z.array(ACLActionSchema).exactOptional(),
            integration: z.array(ACLActionSchema).exactOptional(),
            integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
            integrationConfigurationProjects: z.array(ACLActionSchema).exactOptional(),
            integrationConfigurationTransfer: z.array(ACLActionSchema).exactOptional(),
            integrationVercelConfigurationOverride: z.array(ACLActionSchema).exactOptional(),
            job: z.array(ACLActionSchema).exactOptional(),
            logDrain: z.array(ACLActionSchema).exactOptional(),
            monitoringChart: z.array(ACLActionSchema).exactOptional(),
            monitoringQuery: z.array(ACLActionSchema).exactOptional(),
            notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
            notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
            notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
            notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
            notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
            notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
            notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
            notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
            notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
            notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
            openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
            passwordProtection: z.array(ACLActionSchema).exactOptional(),
            paymentMethod: z.array(ACLActionSchema).exactOptional(),
            permissions: z.array(ACLActionSchema).exactOptional(),
            previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
            proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
            project: z.array(ACLActionSchema).exactOptional(),
            projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
            projectDomain: z.array(ACLActionSchema).exactOptional(),
            projectDomainMove: z.array(ACLActionSchema).exactOptional(),
            projectEnvVars: z.array(ACLActionSchema).exactOptional(),
            projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
            projectEnvVarsUnownedByIntegration: z.array(ACLActionSchema).exactOptional(),
            projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
            projectLink: z.array(ACLActionSchema).exactOptional(),
            projectMember: z.array(ACLActionSchema).exactOptional(),
            projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
            projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
            projectTransfer: z.array(ACLActionSchema).exactOptional(),
            rateLimit: z.array(ACLActionSchema).exactOptional(),
            redis: z.array(ACLActionSchema).exactOptional(),
            remoteCaching: z.array(ACLActionSchema).exactOptional(),
            samlConfig: z.array(ACLActionSchema).exactOptional(),
            secret: z.array(ACLActionSchema).exactOptional(),
            sensitiveEnvironmentVariablePolicy: z.array(ACLActionSchema).exactOptional(),
            sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
            sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
            spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
            spendCapState: z.array(ACLActionSchema).exactOptional(),
            supportCase: z.array(ACLActionSchema).exactOptional(),
            supportCaseComment: z.array(ACLActionSchema).exactOptional(),
            team: z.array(ACLActionSchema).exactOptional(),
            teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
            teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
            teamInvite: z.array(ACLActionSchema).exactOptional(),
            teamInviteCode: z.array(ACLActionSchema).exactOptional(),
            teamJoin: z.array(ACLActionSchema).exactOptional(),
            teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
            teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
            token: z.array(ACLActionSchema).exactOptional(),
            usage: z.array(ACLActionSchema).exactOptional(),
            user: z.array(ACLActionSchema).exactOptional(),
            userConnection: z.array(ACLActionSchema).exactOptional(),
            webAnalytics: z.array(ACLActionSchema).exactOptional(),
            webhook: z.array(ACLActionSchema).exactOptional(),
            'webhook-event': z.array(ACLActionSchema).exactOptional(),
          })
          .exactOptional(),
        protectionBypass: z
          .record(z.string(), z.string())
          .meta({ description: 'Construct a type with a set of properties K of type T' })
          .exactOptional(),
        publicSource: z.boolean().nullable().exactOptional(),
        rootDirectory: z.string().nullable().exactOptional(),
        serverlessFunctionRegion: z.string().nullable().exactOptional(),
        skipGitConnectDuringLink: z.boolean().exactOptional(),
        sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
        ssoProtection: z
          .object({ deploymentType: z.enum(['all', 'preview']) })
          .nullable()
          .exactOptional(),
        targets: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description: "An object containing the deployment's metadata",
                examples: [{ foo: 'bar' }],
              }),
          )
          .meta({
            description: "An object containing the deployment's metadata",
            examples: [{ foo: 'bar' }],
          })
          .exactOptional(),
        transferCompletedAt: z.number().exactOptional(),
        transferStartedAt: z.number().exactOptional(),
        transferToAccountId: z.string().exactOptional(),
        transferredFromAccountId: z.string().exactOptional(),
        updatedAt: z.number().exactOptional(),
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
      z.object({
        idOrName: z
          .union([
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ])
          .meta({ description: 'The unique project identifier or the project name' }),
        production: z
          .enum(['true', 'false'])
          .default('false')
          .meta({ description: 'Filters only production domains when set to `true`.' })
          .exactOptional(),
        gitBranch: z
          .string()
          .meta({ description: 'Filters domains based on specific branch.' })
          .exactOptional(),
        redirects: z
          .enum(['true', 'false'])
          .default('true')
          .meta({
            description:
              'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
          })
          .exactOptional(),
        redirect: z
          .string()
          .meta({
            description: 'Filters domains based on their redirect target.',
            examples: ['example.com'],
          })
          .exactOptional(),
        verified: z
          .enum(['true', 'false'])
          .meta({ description: 'Filters domains based on their verification status.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of domains to list from a request (max 100).',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .default('DESC')
          .meta({ description: 'Domains sort order by createdAt' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        domains: z.array(
          z.object({
            apexName: z.string(),
            createdAt: z.number().exactOptional(),
            gitBranch: z.string().nullable().exactOptional(),
            name: z.string(),
            projectId: z.string(),
            redirect: z.string().nullable().exactOptional(),
            redirectStatusCode: z
              .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
              .nullable()
              .exactOptional(),
            updatedAt: z.number().exactOptional(),
            verification: z
              .array(
                z
                  .object({
                    domain: z.string(),
                    reason: z.string(),
                    type: z.string(),
                    value: z.string(),
                  })
                  .meta({
                    description:
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                  }),
              )
              .meta({
                description:
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              })
              .exactOptional(),
            verified: z
              .boolean()
              .meta({
                description:
                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
              }),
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        teamId: z.string().exactOptional(),
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({ description: 'Git branch to link the project domain', examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
        redirect: z
          .string()
          .nullable()
          .meta({ description: 'Target destination domain for redirect', examples: ['foobar.com'] })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code for domain redirect', examples: [307] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        apexName: z.string(),
        createdAt: z.number().exactOptional(),
        gitBranch: z.string().nullable().exactOptional(),
        name: z.string(),
        projectId: z.string(),
        redirect: z.string().nullable().exactOptional(),
        redirectStatusCode: z
          .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
          .nullable()
          .exactOptional(),
        updatedAt: z.number().exactOptional(),
        verification: z
          .array(
            z
              .object({
                domain: z.string(),
                reason: z.string(),
                type: z.string(),
                value: z.string(),
              })
              .meta({
                description:
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              }),
          )
          .meta({
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({
            description:
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          }),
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        apexName: z.string(),
        createdAt: z.number().exactOptional(),
        gitBranch: z.string().nullable().exactOptional(),
        name: z.string(),
        projectId: z.string(),
        redirect: z.string().nullable().exactOptional(),
        redirectStatusCode: z
          .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
          .nullable()
          .exactOptional(),
        updatedAt: z.number().exactOptional(),
        verification: z
          .array(
            z
              .object({
                domain: z.string(),
                reason: z.string(),
                type: z.string(),
                value: z.string(),
              })
              .meta({
                description:
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              }),
          )
          .meta({
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({
            description:
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          }),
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
        teamId: z.string().exactOptional(),
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({ description: 'Git branch to link the project domain', examples: [null] })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({ description: 'Target destination domain for redirect', examples: ['foobar.com'] })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code for domain redirect', examples: [307] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        apexName: z.string(),
        createdAt: z.number().exactOptional(),
        gitBranch: z.string().nullable().exactOptional(),
        name: z.string(),
        projectId: z.string(),
        redirect: z.string().nullable().exactOptional(),
        redirectStatusCode: z
          .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
          .nullable()
          .exactOptional(),
        updatedAt: z.number().exactOptional(),
        verification: z
          .array(
            z
              .object({
                domain: z.string(),
                reason: z.string(),
                type: z.string(),
                value: z.string(),
              })
              .meta({
                description:
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              }),
          )
          .meta({
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({
            description:
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          }),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        domain: z
          .string()
          .meta({ description: 'The domain name you want to verify', examples: ['example.com'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        apexName: z.string(),
        createdAt: z.number().exactOptional(),
        gitBranch: z.string().nullable().exactOptional(),
        name: z.string(),
        projectId: z.string(),
        redirect: z.string().nullable().exactOptional(),
        redirectStatusCode: z
          .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
          .nullable()
          .exactOptional(),
        updatedAt: z.number().exactOptional(),
        verification: z
          .array(
            z
              .object({
                domain: z.string(),
                reason: z.string(),
                type: z.string(),
                value: z.string(),
              })
              .meta({
                description:
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              }),
          )
          .meta({
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({
            description:
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          }),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        gitBranch: z
          .string()
          .max(250)
          .meta({
            description:
              'If defined, the git branch of the environment variable to filter the results',
            examples: ['feature-1'],
          })
          .exactOptional(),
        decrypt: z
          .enum(['true', 'false'])
          .meta({
            description: 'If true, the environment variable value will be decrypted',
            examples: ['true'],
            deprecated: true,
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description: 'The source that is calling the endpoint.',
            examples: ['vercel-cli:pull'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          configurationId: z.string().nullable().exactOptional(),
          createdAt: z.number().exactOptional(),
          createdBy: z.string().nullable().exactOptional(),
          decrypted: z
            .boolean()
            .meta({ description: 'Whether `value` is decrypted.' })
            .exactOptional(),
          edgeConfigId: z.string().nullable().exactOptional(),
          edgeConfigTokenId: z.string().nullable().exactOptional(),
          gitBranch: z.string().exactOptional(),
          id: z.string().exactOptional(),
          key: z.string().exactOptional(),
          system: z.boolean().exactOptional(),
          target: z
            .xor([
              z.array(z.enum(['production', 'preview', 'development', 'preview', 'development'])),
              z.enum(['production', 'preview', 'development', 'preview', 'development']),
            ])
            .exactOptional(),
          type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']).exactOptional(),
          updatedAt: z.number().exactOptional(),
          updatedBy: z.string().nullable().exactOptional(),
          value: z.string().exactOptional(),
        }),
        z.object({
          envs: z.array(
            z.object({
              configurationId: z.string().nullable().exactOptional(),
              createdAt: z.number().exactOptional(),
              createdBy: z.string().nullable().exactOptional(),
              decrypted: z
                .boolean()
                .meta({ description: 'Whether `value` is decrypted.' })
                .exactOptional(),
              edgeConfigId: z.string().nullable().exactOptional(),
              edgeConfigTokenId: z.string().nullable().exactOptional(),
              gitBranch: z.string().exactOptional(),
              id: z.string().exactOptional(),
              key: z.string().exactOptional(),
              system: z.boolean().exactOptional(),
              target: z
                .xor([
                  z.array(
                    z.enum(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  z.enum(['production', 'preview', 'development', 'preview', 'development']),
                ])
                .exactOptional(),
              type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']).exactOptional(),
              updatedAt: z.number().exactOptional(),
              updatedBy: z.string().nullable().exactOptional(),
              value: z.string().exactOptional(),
            }),
          ),
          pagination: PaginationSchema,
        }),
        z
          .object({
            envs: z.array(
              z.object({
                configurationId: z.string().nullable().exactOptional(),
                createdAt: z.number().exactOptional(),
                createdBy: z.string().nullable().exactOptional(),
                decrypted: z
                  .boolean()
                  .meta({ description: 'Whether `value` is decrypted.' })
                  .exactOptional(),
                edgeConfigId: z.string().nullable().exactOptional(),
                edgeConfigTokenId: z.string().nullable().exactOptional(),
                gitBranch: z.string().exactOptional(),
                id: z.string().exactOptional(),
                key: z.string().exactOptional(),
                system: z.boolean().exactOptional(),
                target: z
                  .xor([
                    z.array(
                      z.enum(['production', 'preview', 'development', 'preview', 'development']),
                    ),
                    z.enum(['production', 'preview', 'development', 'preview', 'development']),
                  ])
                  .exactOptional(),
                type: z
                  .enum(['secret', 'system', 'encrypted', 'plain', 'sensitive'])
                  .exactOptional(),
                updatedAt: z.number().exactOptional(),
                updatedBy: z.string().nullable().exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          })
          .meta({ description: 'The list of environment variables for the given project' }),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.array(
          z.object({
            configurationId: z.string().nullable().exactOptional(),
            createdAt: z.number().exactOptional(),
            createdBy: z.string().nullable().exactOptional(),
            decrypted: z
              .boolean()
              .meta({ description: 'Whether `value` is decrypted.' })
              .exactOptional(),
            edgeConfigId: z.string().nullable().exactOptional(),
            edgeConfigTokenId: z.string().nullable().exactOptional(),
            gitBranch: z.string().exactOptional(),
            id: z.string().exactOptional(),
            key: z.string(),
            target: z
              .xor([
                z.array(
                  z.enum([
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ]),
                ),
                z.enum([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ])
              .exactOptional(),
            type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: z.number().exactOptional(),
            updatedBy: z.string().nullable().exactOptional(),
            value: z.string(),
          }),
        ),
        z.object({
          configurationId: z.string().nullable().exactOptional(),
          createdAt: z.number().exactOptional(),
          createdBy: z.string().nullable().exactOptional(),
          decrypted: z
            .boolean()
            .meta({ description: 'Whether `value` is decrypted.' })
            .exactOptional(),
          edgeConfigId: z.string().nullable().exactOptional(),
          edgeConfigTokenId: z.string().nullable().exactOptional(),
          gitBranch: z.string().exactOptional(),
          id: z.string().exactOptional(),
          key: z.string(),
          system: z.boolean().exactOptional(),
          target: z
            .xor([
              z.array(
                z.enum([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              z.enum([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ])
            .exactOptional(),
          type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: z.number().exactOptional(),
          updatedBy: z.string().nullable().exactOptional(),
          value: z.string(),
        }),
        z.object({
          configurationId: z.string().nullable().exactOptional(),
          createdAt: z.number().exactOptional(),
          createdBy: z.string().nullable().exactOptional(),
          decrypted: z
            .boolean()
            .meta({ description: 'Whether `value` is decrypted.' })
            .exactOptional(),
          edgeConfigId: z.string().nullable().exactOptional(),
          edgeConfigTokenId: z.string().nullable().exactOptional(),
          gitBranch: z.string().exactOptional(),
          id: z.string().exactOptional(),
          key: z.string(),
          target: z
            .xor([
              z.array(
                z.enum([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              z.enum([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ])
            .exactOptional(),
          type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: z.number().exactOptional(),
          updatedBy: z.string().nullable().exactOptional(),
          value: z.string(),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
        teamId: z.string().exactOptional(),
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({
            description: 'The git branch of the environment variable',
            examples: ['feature-1'],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description: 'The name of the environment variable',
            examples: ['GITHUB_APP_ID'],
          })
          .exactOptional(),
        target: z
          .array(
            z.enum([
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ]),
          )
          .meta({
            description: 'The target environment of the environment variable',
            examples: [['preview']],
          })
          .exactOptional(),
        type: z
          .enum(['system', 'secret', 'encrypted', 'plain', 'sensitive'])
          .meta({ description: 'The type of environment variable', examples: ['plain'] })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['bkWIjbnxcvo78'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        configurationId: z.string().nullable().exactOptional(),
        createdAt: z.number().exactOptional(),
        createdBy: z.string().nullable().exactOptional(),
        decrypted: z
          .boolean()
          .meta({ description: 'Whether `value` is decrypted.' })
          .exactOptional(),
        edgeConfigId: z.string().nullable().exactOptional(),
        edgeConfigTokenId: z.string().nullable().exactOptional(),
        gitBranch: z.string().exactOptional(),
        id: z.string().exactOptional(),
        key: z.string(),
        target: z
          .xor([
            z.array(z.enum(['production', 'preview', 'development', 'preview', 'development'])),
            z.enum(['production', 'preview', 'development', 'preview', 'development']),
          ])
          .exactOptional(),
        type: z.enum(['system', 'encrypted', 'plain', 'sensitive', 'secret']),
        updatedAt: z.number().exactOptional(),
        updatedBy: z.string().nullable().exactOptional(),
        value: z.string(),
      }),
    ),
}
