import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddonConfigProviderViewSchema,
  AddonMigrationSchema,
  AddonProviderSsoSchema,
  AddonSchema,
  AppInstanceSchema,
  ApplicationSchema,
  AvatarSchema,
  ChangePasswordSchema,
  ConsoSchema,
  ConsumerSchema,
  CountrySchema,
  CreditsSchema,
  DeploymentSchema,
  DeploymentSummarySchema,
  EnvSchema,
  EnvVarSchema,
  FeatureSchema,
  InstanceSchema,
  KeySchema,
  ListEnvSchema,
  NetworkGroupSchema,
  OrganisationSchema,
  PaymentDataSchema,
  PaymentProviderSchema,
  PeerSchema,
  PlanSchema,
  ProviderSchema,
  RightsSchema,
  Schema1Schema,
  SecretSchema,
  SsoSchema,
  SummarySchema,
  SupernovaInstanceViewSchema,
  TokenSchema,
  TransactionIdSchema,
  URLSchema,
  UserSchema,
  VhostSchema,
  WannabeAddonProviderAPISchema,
  WannabeAddonSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeOauthAppSchema,
  WannabeOrganisationSchema,
  WannabePlanFeatureSchema,
  WannabeUserSchema,
  WireGuardConfigurationSchema,
  ZoneSchema,
} from './components'

export const contract = {
  getOpenapi: oc.route({
    method: 'GET',
    path: '//openapi',
    tags: ['all'],
    successDescription: 'The swagger documenting this API in yaml format.',
  }),
  getApplicationAppIdEnvironment: oc
    .route({
      method: 'GET',
      path: '/application/{appId}/environment',
      tags: ['all'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), token: v.optional(v.string()) })),
  putApplicationAppIdEnvironment: oc
    .route({
      method: 'PUT',
      path: '/application/{appId}/environment',
      tags: ['all'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), token: v.optional(v.string()) })),
  postAuthorize: oc.route({
    method: 'POST',
    path: '/authorize',
    tags: ['all'],
    description: 'Handled by our API.',
    successDescription: 'authorize',
  }),
  getEventsEventSocket: oc.route({
    method: 'GET',
    path: '/events/event-socket',
    tags: ['all', 'events'],
    description:
      'Retrieve events as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
  }),
  getGithub: oc
    .route({
      method: 'GET',
      path: '/github',
      tags: ['all', 'github'],
      successDescription: 'startGithub',
    })
    .output(TransactionIdSchema),
  getGithubApplications: oc
    .route({
      method: 'GET',
      path: '/github/applications',
      tags: ['all', 'applications', 'github'],
      successDescription: 'getGithubApplications',
    })
    .output(v.array(ApplicationSchema)),
  getGithubCallback: oc
    .route({
      method: 'GET',
      path: '/github/callback',
      tags: ['all', 'github'],
      successDescription: 'githubCallback',
    })
    .input(
      v.object({
        code: v.optional(v.string()),
        state: v.optional(v.string()),
        error: v.optional(v.string()),
        error_description: v.optional(v.string()),
        error_uri: v.optional(v.string()),
      }),
    ),
  getGithubEmails: oc.route({
    method: 'GET',
    path: '/github/emails',
    tags: ['all', 'github'],
    successDescription: 'getGithubEmails',
  }),
  getGithubKeys: oc
    .route({
      method: 'GET',
      path: '/github/keys',
      tags: ['all', 'github'],
      successDescription: 'getGithubKeys',
    })
    .output(v.array(KeySchema)),
  getGithubLink: oc
    .route({
      method: 'GET',
      path: '/github/link',
      tags: ['all', 'github'],
      successDescription: 'linkGithub',
    })
    .input(
      v.object({ transactionId: v.optional(v.string()), redirectUrl: v.optional(v.string()) }),
    ),
  deleteGithubLink: oc.route({
    method: 'DELETE',
    path: '/github/link',
    tags: ['all', 'github'],
    successDescription: 'unlinkGithub',
  }),
  getGithubLogin: oc
    .route({
      method: 'GET',
      path: '/github/login',
      tags: ['all', 'github'],
      successDescription: 'githubLogin',
    })
    .input(
      v.object({ redirectUrl: v.optional(v.string()), fromAuthorize: v.optional(v.string()) }),
    ),
  postGithubRedeploy: oc.route({
    method: 'POST',
    path: '/github/redeploy',
    tags: ['all', 'github'],
    successDescription: 'redeployApp',
  }),
  getGithubSignup: oc
    .route({
      method: 'GET',
      path: '/github/signup',
      tags: ['all', 'github'],
      successDescription: 'githubSignup',
    })
    .input(
      v.object({ redirectUrl: v.optional(v.string()), fromAuthorize: v.optional(v.string()) }),
    ),
  postGithubSignup: oc
    .route({
      method: 'POST',
      path: '/github/signup',
      tags: ['all', 'github'],
      successDescription: 'finsihGithubSignup',
    })
    .input(
      v.object({
        transactionId: v.optional(v.string()),
        name: v.optional(v.string()),
        otherId: v.optional(v.string()),
        otherEmail: v.optional(v.string()),
        password: v.optional(v.string()),
        autoLink: v.optional(v.string()),
        terms: v.optional(v.string()),
      }),
    ),
  getGithubUsername: oc.route({
    method: 'GET',
    path: '/github/username',
    tags: ['all', 'github'],
    successDescription: 'getGithubUsername',
  }),
  getLogsSocketAppId: oc
    .route({
      method: 'GET',
      path: '/logs-socket/{appId}',
      tags: ['all'],
      description:
        'WebSocket to get logs for :appID. Optional queryString arg bind_to_es=true to bind WS on log storage and not real time AMQP broker',
    })
    .input(v.object({ appId: v.string() })),
  getLogsDrains: oc.route({
    method: 'GET',
    path: '/logs/drains',
    tags: ['all', 'logs'],
    description: 'Fetch all the logs drains (ccadmin dedicated route)',
  }),
  putLogsDrainsDrainId: oc
    .route({
      method: 'PUT',
      path: '/logs/drains/{drainId}',
      tags: ['all', 'logs'],
      description: 'Fetch all the logs drains (ccadmin dedicated route)',
    })
    .input(v.object({ drainId: v.string() })),
  getLogsLogsChunkedAppId: oc
    .route({
      method: 'GET',
      path: '/logs/logs-chunked/{appId}',
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
    })
    .input(
      v.object({
        appId: v.string(),
        download: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getLogsLogsSocketAppId: oc
    .route({
      method: 'GET',
      path: '/logs/logs-socket/{appId}',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
    })
    .input(
      v.object({
        appId: v.string(),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        filter: v.optional(v.string()),
        deployment_id: v.optional(v.string()),
      }),
    ),
  getLogsAppId: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}',
      tags: ['all', 'logs'],
      description: 'Fetch the logs for a given application',
    })
    .input(
      v.object({
        appId: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        filter: v.optional(v.string()),
        deployment_id: v.optional(v.string()),
      }),
    ),
  getLogsAppIdDrains: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
    })
    .input(v.object({ appId: v.string() })),
  postLogsAppIdDrains: oc
    .route({
      method: 'POST',
      path: '/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      successStatus: 201,
    })
    .input(v.object({ appId: v.string() })),
  getLogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
    })
    .input(v.object({ appId: v.string() })),
  deleteLogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'DELETE',
      path: '/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      successStatus: 204,
    })
    .input(v.object({ appId: v.string() })),
  getLogsAppIdSse: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/sse',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
    })
    .input(v.object({ appId: v.string() })),
  getNewsfeedsBlog: oc.route({
    method: 'GET',
    path: '/newsfeeds/blog',
    tags: ['all'],
    successDescription: 'getBlogFeed',
  }),
  getNewsfeedsEngineering: oc.route({
    method: 'GET',
    path: '/newsfeeds/engineering',
    tags: ['all'],
    successDescription: 'getEngineeringFeed',
  }),
  getNotificationsEmailhooksOwnerId: oc
    .route({
      method: 'GET',
      path: '/notifications/emailhooks/{ownerId}',
      tags: ['all'],
      description: 'list created e-mail hooks',
    })
    .input(v.object({ ownerId: v.string() })),
  postNotificationsEmailhooksOwnerId: oc
    .route({
      method: 'POST',
      path: '/notifications/emailhooks/{ownerId}',
      tags: ['all'],
      description: 'create a hook for e-mail notifications',
      successStatus: 201,
    })
    .input(v.object({ ownerId: v.string() })),
  putNotificationsEmailhooksOwnerIdId: oc
    .route({
      method: 'PUT',
      path: '/notifications/emailhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'edit an e-mail hook',
    })
    .input(v.object({ ownerId: v.string() })),
  deleteNotificationsEmailhooksOwnerIdId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/emailhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'delete an e-mail hook',
      successStatus: 204,
    })
    .input(v.object({ ownerId: v.string() })),
  getNotificationsInfoEvents: oc.route({
    method: 'GET',
    path: '/notifications/info/events',
    tags: ['all', 'events'],
    description: 'list available events',
  }),
  getNotificationsInfoWebhookformats: oc.route({
    method: 'GET',
    path: '/notifications/info/webhookformats',
    tags: ['all'],
    description: 'list available webhook formats',
  }),
  getNotificationsWebhooksOwnerId: oc
    .route({
      method: 'GET',
      path: '/notifications/webhooks/{ownerId}',
      tags: ['all'],
      description: 'list created hooks',
    })
    .input(v.object({ ownerId: v.string() })),
  postNotificationsWebhooksOwnerId: oc
    .route({
      method: 'POST',
      path: '/notifications/webhooks/{ownerId}',
      tags: ['all'],
      description: 'create a hook for notifications',
      successStatus: 201,
    })
    .input(v.object({ ownerId: v.string() })),
  putNotificationsWebhooksOwnerIdId: oc
    .route({
      method: 'PUT',
      path: '/notifications/webhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'edit a hook',
    })
    .input(v.object({ ownerId: v.string() })),
  deleteNotificationsWebhooksOwnerIdId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/webhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'delete a hook',
      successStatus: 204,
    })
    .input(v.object({ ownerId: v.string() })),
  postOauthAccessToken: oc
    .route({
      method: 'POST',
      path: '/oauth/access_token',
      tags: ['all', 'oauth'],
      successDescription: 'postAccessTokenRequest',
    })
    .input(
      v.object({
        oauth_consumer_key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        oauth_signature_method: v.optional(v.string()),
        oauth_signature: v.optional(v.string()),
        oauth_timestamp: v.optional(v.string()),
        oauth_nonce: v.optional(v.string()),
        oauth_version: v.optional(v.string()),
        oauth_verifier: v.optional(v.string()),
        oauth_callback: v.optional(v.string()),
        oauth_token_secret: v.optional(v.string()),
        oauth_callback_confirmed: v.optional(v.string()),
      }),
    ),
  postOauthAccessTokenQuery: oc
    .route({
      method: 'POST',
      path: '/oauth/access_token_query',
      tags: ['all', 'oauth'],
      successDescription: 'Status 200',
    })
    .input(
      v.object({
        oauth_consumer_key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        oauth_signature_method: v.optional(v.string()),
        oauth_signature: v.optional(v.string()),
        oauth_timestamp: v.optional(v.string()),
        oauth_nonce: v.optional(v.string()),
        oauth_version: v.optional(v.string()),
        oauth_verifier: v.optional(v.string()),
        oauth_callback: v.optional(v.string()),
        oauth_token_secret: v.optional(v.string()),
        oauth_callback_confirmed: v.optional(v.string()),
      }),
    ),
  getOauthAuthorize: oc
    .route({
      method: 'GET',
      path: '/oauth/authorize',
      tags: ['all', 'oauth'],
      successDescription: 'authorizeForm',
    })
    .input(v.object({ oauth_token: v.optional(v.string()) })),
  postOauthAuthorize: oc
    .route({
      method: 'POST',
      path: '/oauth/authorize',
      tags: ['all', 'oauth'],
      successDescription: 'authorizeToken',
    })
    .input(
      v.object({
        almighty: v.optional(v.string()),
        access_organisations: v.optional(v.string()),
        manage_organisations: v.optional(v.string()),
        manage_organisations_services: v.optional(v.string()),
        manage_organisations_applications: v.optional(v.string()),
        manage_organisations_members: v.optional(v.string()),
        access_organisations_bills: v.optional(v.string()),
        access_organisations_credit_count: v.optional(v.string()),
        access_organisations_consumption_statistics: v.optional(v.string()),
        access_personal_information: v.optional(v.string()),
        manage_personal_information: v.optional(v.string()),
        manage_ssh_keys: v.optional(v.string()),
        manage_services: v.optional(v.string()),
        manage_applications: v.optional(v.string()),
        access_bills: v.optional(v.string()),
        access_credit_count: v.optional(v.string()),
        access_consumption_statistics: v.optional(v.string()),
      }),
    ),
  postOauthRequestToken: oc
    .route({
      method: 'POST',
      path: '/oauth/request_token',
      tags: ['all', 'oauth'],
      successDescription: 'postReqTokenRequest',
    })
    .input(
      v.object({
        oauth_consumer_key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        oauth_signature_method: v.optional(v.string()),
        oauth_signature: v.optional(v.string()),
        oauth_timestamp: v.optional(v.string()),
        oauth_nonce: v.optional(v.string()),
        oauth_version: v.optional(v.string()),
        oauth_verifier: v.optional(v.string()),
        oauth_callback: v.optional(v.string()),
        oauth_token_secret: v.optional(v.string()),
        oauth_callback_confirmed: v.optional(v.string()),
      }),
    ),
  postOauthRequestTokenQuery: oc
    .route({
      method: 'POST',
      path: '/oauth/request_token_query',
      tags: ['all', 'oauth'],
      successDescription: 'Status 200',
    })
    .input(
      v.object({
        oauth_consumer_key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        oauth_signature_method: v.optional(v.string()),
        oauth_signature: v.optional(v.string()),
        oauth_timestamp: v.optional(v.string()),
        oauth_nonce: v.optional(v.string()),
        oauth_version: v.optional(v.string()),
        oauth_verifier: v.optional(v.string()),
        oauth_callback: v.optional(v.string()),
        oauth_token_secret: v.optional(v.string()),
        oauth_callback_confirmed: v.optional(v.string()),
      }),
    ),
  getOauthRights: oc
    .route({
      method: 'GET',
      path: '/oauth/rights',
      tags: ['all', 'oauth'],
      successDescription: 'getAvailableRights',
    })
    .output(RightsSchema),
  getOpenapiType: oc
    .route({
      method: 'GET',
      path: '/openapi.{type}',
      tags: ['all'],
      summary: 'Get the swagger for this API as {type}',
      description: 'Get the swagger for this API as {type}. Type can be either "yml" or "json".',
      successDescription: 'This API swagger documentation in {type} format.',
    })
    .input(v.object({ type: v.string() })),
  getOrganisations: oc
    .route({
      method: 'GET',
      path: '/organisations',
      tags: ['all', 'organisations'],
      successDescription: 'getUserOrganisations',
    })
    .input(v.object({ user: v.optional(v.string()) }))
    .output(v.array(OrganisationSchema)),
  postOrganisations: oc
    .route({
      method: 'POST',
      path: '/organisations',
      tags: ['all', 'organisations'],
      successDescription: 'createOrganisation',
    })
    .input(WannabeOrganisationSchema),
  getOrganisationsId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}',
      tags: ['all', 'organisations'],
      successDescription: 'getOrganisation',
    })
    .input(v.object({ id: v.string() }))
    .output(OrganisationSchema),
  putOrganisationsId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}',
      tags: ['all', 'organisations'],
      successDescription: 'editOrganisation',
    })
    .input(
      v.object({
        id: v.string(),
        VAT: v.optional(v.string()),
        address: v.optional(v.pipe(v.string(), v.description('The address of the organisation.'))),
        city: v.optional(v.pipe(v.string(), v.description('The city of the organisation.'))),
        company: v.optional(
          v.pipe(v.string(), v.description("The company's name of the organisation.")),
        ),
        country: v.optional(v.pipe(v.string(), v.description('The country of the organisation.'))),
        description: v.pipe(v.string(), v.description('The description of the organisation.')),
        name: v.pipe(v.string(), v.description('The name of the organisation.')),
        zipcode: v.optional(
          v.pipe(v.string(), v.description("The zipcode of the city's organisation.")),
        ),
      }),
    ),
  deleteOrganisationsId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteOrganisation',
    })
    .input(v.object({ id: v.string() })),
  getOrganisationsIdAddonproviders: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders',
      tags: ['all', 'organisations'],
      successDescription: 'Get all informations about all providers.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(ProviderSchema)),
  postOrganisationsIdAddonproviders: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders',
      tags: ['all', 'organisations'],
      successDescription: 'createProvider',
    })
    .input(v.object({ id: v.string(), api: WannabeAddonProviderAPISchema, name: v.string() })),
  getOrganisationsIdAddonprovidersProviderId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}',
      tags: ['all', 'organisations'],
      successDescription: 'Get all informations about given provider.',
    })
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .output(ProviderSchema),
  putOrganisationsIdAddonprovidersProviderId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}',
      tags: ['all', 'organisations'],
      successDescription: 'updateProviderInfos',
    })
    .input(
      v.object({
        id: v.string(),
        providerId: v.string(),
        api: WannabeAddonProviderAPISchema,
        name: v.string(),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}',
      tags: ['all', 'organisations'],
      summary: 'Remove an add-on provider',
      description: 'Remove a given add-on provider. providerId must be owned by organisation {id}.',
      successStatus: 204,
      successDescription: 'If the deletion was successful.',
    })
    .input(v.object({ id: v.string(), providerId: v.string() })),
  getOrganisationsIdAddonprovidersProviderIdFeatures: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/features',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderFeatures',
    })
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .output(v.array(FeatureSchema)),
  postOrganisationsIdAddonprovidersProviderIdFeatures: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/features',
      tags: ['all', 'organisations'],
      successDescription: 'addProviderFeature',
    })
    .input(
      v.object({
        id: v.string(),
        providerId: v.string(),
        name: v.string(),
        type: v.pipe(v.string(), v.description('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE')),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}/features/{featureId}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteProviderFeature',
    })
    .input(v.object({ id: v.string(), featureId: v.string(), providerId: v.string() })),
  getOrganisationsIdAddonprovidersProviderIdPlans: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/plans',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderPlans',
    })
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .output(v.array(PlanSchema)),
  postOrganisationsIdAddonprovidersProviderIdPlans: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/plans',
      tags: ['all', 'organisations'],
      successDescription: 'addProviderPlan',
    })
    .input(
      v.object({
        id: v.string(),
        providerId: v.string(),
        features: v.array(WannabePlanFeatureSchema),
        name: v.string(),
        price: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        slug: v.string(),
      }),
    ),
  getOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderPlan',
    })
    .input(v.object({ id: v.string(), providerId: v.string(), planId: v.string() }))
    .output(PlanSchema),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'editProviderPlan',
    })
    .input(
      v.object({
        id: v.string(),
        providerId: v.string(),
        planId: v.string(),
        features: v.array(WannabePlanFeatureSchema),
        name: v.string(),
        price: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        slug: v.string(),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteProviderPlan',
    })
    .input(v.object({ id: v.string(), providerId: v.string(), planId: v.string() })),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
      tags: ['all', 'organisations'],
      successDescription: 'editProviderPlanFeature',
    })
    .input(
      v.object({
        id: v.string(),
        featureName: v.string(),
        providerId: v.string(),
        planId: v.string(),
        name: v.string(),
        type: v.string(),
        value: v.string(),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteProviderPlanFeature',
    })
    .input(
      v.object({
        id: v.string(),
        featureName: v.string(),
        providerId: v.string(),
        planId: v.string(),
      }),
    ),
  getOrganisationsIdAddonprovidersProviderIdSso: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/sso',
      tags: ['all', 'organisations'],
      successDescription: 'getSSOData',
    })
    .input(v.object({ providerId: v.string(), id: v.string() }))
    .output(AddonProviderSsoSchema),
  getOrganisationsIdAddonprovidersProviderIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/tags',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderTags',
    })
    .input(v.object({ id: v.string(), providerId: v.string() })),
  postOrganisationsIdAddonprovidersProviderIdTesters: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/testers',
      tags: ['all', 'organisations'],
      successDescription: 'addBetaTester',
    })
    .input(v.object({ id: v.string(), providerId: v.string() })),
  getOrganisationsIdAddons: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddons',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(AddonSchema)),
  postOrganisationsIdAddons: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addons',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'provisionAddon',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.string(),
        payment: PaymentDataSchema,
        plan: v.string(),
        providerId: v.pipe(v.string(), v.description('')),
        region: v.string(),
      }),
    ),
  postOrganisationsIdAddonsPreorders: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addons/preorders',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.string(),
        payment: PaymentDataSchema,
        plan: v.string(),
        providerId: v.pipe(v.string(), v.description('')),
        region: v.string(),
      }),
    ),
  getOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddon',
    })
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(AddonSchema),
  putOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'Update addon information',
    })
    .input(
      v.object({
        id: v.string(),
        addonId: v.string(),
        name: v.string(),
        payment: PaymentDataSchema,
        plan: v.string(),
        providerId: v.pipe(v.string(), v.description('')),
        region: v.string(),
      }),
    ),
  deleteOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'deprovisionAddon',
    })
    .input(v.object({ id: v.string(), addonId: v.string() })),
  getOrganisationsIdAddonsAddonIdApplications: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/applications',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getApplicationsLinkedToAddon',
    })
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(v.array(ApplicationSchema)),
  getOrganisationsIdAddonsAddonIdEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/env',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddonEnv',
    })
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(v.array(ListEnvSchema)),
  getOrganisationsIdAddonsAddonIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/instances',
      tags: ['all', 'addons', 'organisations'],
      summary: 'List instances for this add-on.',
      successDescription: 'The instance list',
    })
    .input(
      v.object({
        id: v.string(),
        addonId: v.string(),
        deploymentId: v.optional(v.string()),
        withDeleted: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.array(SupernovaInstanceViewSchema), v.description('List of instances.'))),
  getOrganisationsIdAddonsAddonIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a specific instance for {addonId}',
      successDescription: 'An instance',
    })
    .input(v.object({ instanceId: v.string(), id: v.string(), addonId: v.string() }))
    .output(SupernovaInstanceViewSchema),
  getOrganisationsIdAddonsAddonIdMigrations: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/migrations',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get past migrations from add-on.',
      successDescription: 'List of migrations',
    })
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(v.array(AddonMigrationSchema)),
  postOrganisationsIdAddonsAddonIdMigrations: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addons/{addonId}/migrations',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Start a new add-on migration',
      successDescription: 'Migration has started.',
    })
    .input(
      v.object({
        id: v.string(),
        addonId: v.string(),
        planId: v.optional(
          v.pipe(
            v.string(),
            v.description('Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"'),
          ),
        ),
        region: v.optional(
          v.pipe(v.string(), v.description('New region. E.g. "EU", "US", "Par2"')),
        ),
      }),
    )
    .output(v.pipe(v.object({}), v.description('The output of the POST to the add-on API.'))),
  getOrganisationsIdAddonsAddonIdMigrationsMigrationId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a given migration',
      successDescription: 'The migration object',
    })
    .input(v.object({ migrationId: v.string(), id: v.string(), addonId: v.string() }))
    .output(AddonMigrationSchema),
  getOrganisationsIdAddonsAddonIdSso: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/sso',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getSSOData',
    })
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(SsoSchema),
  getOrganisationsIdAddonsAddonIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/tags',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddonTags',
    })
    .input(v.object({ id: v.string(), addonId: v.string() })),
  putOrganisationsIdAddonsAddonIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'addAddonTag',
    })
    .input(v.object({ id: v.string(), tag: v.string(), addonId: v.string(), body: v.string() })),
  deleteOrganisationsIdAddonsAddonIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'deleteAddonTag',
    })
    .input(v.object({ id: v.string(), tag: v.string(), addonId: v.string() })),
  getOrganisationsIdApplications: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getAllApplications',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(ApplicationSchema)),
  postOrganisationsIdApplications: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/applications',
      tags: ['all', 'applications', 'organisations'],
      description:
        'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
      successDescription: 'addApplication',
    })
    .input(
      v.object({
        id: v.string(),
        archived: v.optional(v.optional(v.boolean(), false)),
        cancelOnPush: v.optional(v.optional(v.boolean(), false)),
        deploy: v.string(),
        description: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        favourite: v.optional(v.optional(v.boolean(), false)),
        homogeneous: v.optional(v.optional(v.boolean(), false)),
        instanceType: v.optional(v.string()),
        instanceVariant: v.optional(v.string()),
        instanceVersion: v.optional(v.string()),
        maxFlavor: v.optional(v.string()),
        maxInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        minFlavor: v.optional(v.string()),
        minInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        name: v.string(),
        oauthApp: v.optional(WannabeOauthAppSchema),
        oauthAppId: v.optional(v.string()),
        oauthService: v.optional(v.string()),
        separateBuild: v.optional(v.optional(v.boolean(), false)),
        shutdownable: v.optional(v.optional(v.boolean(), false)),
        stickySessions: v.optional(v.optional(v.boolean(), false)),
        tags: v.optional(v.array(v.string())),
        zone: v.string(),
      }),
    ),
  getOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(ApplicationSchema),
  putOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplication',
    })
    .input(
      v.object({
        id: v.string(),
        appId: v.string(),
        archived: v.optional(v.optional(v.boolean(), false)),
        cancelOnPush: v.optional(v.optional(v.boolean(), false)),
        deploy: v.string(),
        description: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        favourite: v.optional(v.optional(v.boolean(), false)),
        homogeneous: v.optional(v.optional(v.boolean(), false)),
        instanceType: v.optional(v.string()),
        instanceVariant: v.optional(v.string()),
        instanceVersion: v.optional(v.string()),
        maxFlavor: v.optional(v.string()),
        maxInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        minFlavor: v.optional(v.string()),
        minInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        name: v.string(),
        oauthApp: v.optional(WannabeOauthAppSchema),
        oauthAppId: v.optional(v.string()),
        oauthService: v.optional(v.string()),
        separateBuild: v.optional(v.optional(v.boolean(), false)),
        shutdownable: v.optional(v.optional(v.boolean(), false)),
        stickySessions: v.optional(v.optional(v.boolean(), false)),
        tags: v.optional(v.array(v.string())),
        zone: v.string(),
      }),
    ),
  deleteOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string() })),
  getOrganisationsIdApplicationsAppIdAddons: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getAddonsLinkedToApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(AddonSchema)),
  postOrganisationsIdApplicationsAppIdAddons: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'linkAddonToApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string(), body: v.string() })),
  getOrganisationsIdApplicationsAppIdAddonsEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/addons/env',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getEnvOfAddonsLinkedToApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(EnvSchema)),
  deleteOrganisationsIdApplicationsAppIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/addons/{addonId}',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'unlinkAddonFromApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string(), addonId: v.string() })),
  putOrganisationsIdApplicationsAppIdBranch: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/branch',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), id: v.string() })),
  getOrganisationsIdApplicationsAppIdBranches: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/branches',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), id: v.string() })),
  putOrganisationsIdApplicationsAppIdBuildflavor: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/buildflavor',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), id: v.string() })),
  getOrganisationsIdApplicationsAppIdDependencies: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependencies',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDependencies',
    })
    .input(v.object({ appId: v.string(), id: v.string() }))
    .output(v.array(ApplicationSchema)),
  getOrganisationsIdApplicationsAppIdDependenciesEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependencies/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Get env variables defined by application dependencies',
    })
    .input(v.object({ appId: v.string(), id: v.string() })),
  putOrganisationsIdApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addApplicationDependency',
    })
    .input(
      v.object({ dependencyId: v.string(), appId: v.string(), id: v.string(), body: v.string() }),
    ),
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplicationDependency',
    })
    .input(v.object({ dependencyId: v.string(), appId: v.string(), id: v.string() })),
  getOrganisationsIdApplicationsAppIdDependents: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependents',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDependents',
    })
    .input(v.object({ appId: v.string(), id: v.string() }))
    .output(v.array(ApplicationSchema)),
  getOrganisationsIdApplicationsAppIdDeployments: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/deployments',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDeploymentsForOrga',
    })
    .input(
      v.object({
        id: v.string(),
        appId: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
        action: v.optional(v.string()),
      }),
    )
    .output(v.array(DeploymentSchema)),
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), deploymentId: v.string(), id: v.string() })),
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDeploymentsForOrga',
    })
    .input(v.object({ id: v.string(), appId: v.string(), deploymentId: v.string() })),
  getOrganisationsIdApplicationsAppIdEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationEnv',
    })
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(ListEnvSchema)),
  putOrganisationsIdApplicationsAppIdEnv: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplicationEnvironment',
    })
    .input(v.object({ id: v.string(), appId: v.string(), name: v.string(), value: v.string() })),
  putOrganisationsIdApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplicationEnv',
    })
    .input(
      v.object({
        id: v.string(),
        appId: v.string(),
        envName: v.string(),
        name: v.string(),
        value: v.string(),
      }),
    ),
  deleteOrganisationsIdApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'removeApplicationEnv',
    })
    .input(v.object({ id: v.string(), appId: v.string(), envName: v.string() })),
  getOrganisationsIdApplicationsAppIdExposedEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), id: v.string() })),
  putOrganisationsIdApplicationsAppIdExposedEnv: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), id: v.string() })),
  getOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationInstances',
    })
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(AppInstanceSchema)),
  postOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'redeployApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string(), commit: v.optional(v.string()) })),
  deleteOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'undeployApplication',
    })
    .input(v.object({ id: v.string(), appId: v.string() })),
  getOrganisationsIdApplicationsAppIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/instances/{instanceId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(v.object({ instanceId: v.string(), appId: v.string(), id: v.string() })),
  getOrganisationsIdApplicationsAppIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/tags',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationTags',
    })
    .input(v.object({ id: v.string(), appId: v.string() })),
  putOrganisationsIdApplicationsAppIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addApplicationTag',
    })
    .input(v.object({ id: v.string(), appId: v.string(), tag: v.string(), body: v.string() })),
  deleteOrganisationsIdApplicationsAppIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplicationTag',
    })
    .input(v.object({ id: v.string(), appId: v.string(), tag: v.string() })),
  getOrganisationsIdApplicationsAppIdVhosts: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/vhosts',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getVhosts',
    })
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(VhostSchema)),
  getOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getFavouriteVhost',
    })
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(VhostSchema),
  putOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'markFavouriteVhost',
    })
    .input(v.object({ id: v.string(), appId: v.string(), fqdn: v.string() })),
  deleteOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'unmarkFavouriteVhost',
    })
    .input(v.object({ id: v.string(), appId: v.string() })),
  putOrganisationsIdApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addVhost',
    })
    .input(v.object({ id: v.string(), appId: v.string(), domain: v.string(), fqdn: v.string() })),
  deleteOrganisationsIdApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'removeVhost',
    })
    .input(v.object({ id: v.string(), appId: v.string(), domain: v.string() })),
  putOrganisationsIdAvatar: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/avatar',
      tags: ['all', 'organisations'],
      description:
        'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
      successDescription: 'setOrgaAvatar\nsetOrgaAvatarFromSource',
    })
    .input(v.object({ id: v.string() })),
  getOrganisationsIdConsumers: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumers',
      tags: ['all', 'organisations'],
      successDescription: 'getConsumers',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(ConsumerSchema)),
  postOrganisationsIdConsumers: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/consumers',
      tags: ['all', 'organisations'],
      successDescription: 'createConsumer',
    })
    .input(
      v.object({
        id: v.string(),
        baseUrl: URLSchema,
        description: v.optional(v.string()),
        name: v.string(),
        picture: v.optional(v.pipe(v.string(), v.description(''))),
        rights: v.object({ activated: v.optional(v.boolean(), false), right: v.string() }),
        url: URLSchema,
      }),
    ),
  getOrganisationsIdConsumersKey: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumers/{key}',
      tags: ['all', 'organisations'],
      successDescription: 'getConsumer',
    })
    .input(v.object({ id: v.string(), key: v.string() }))
    .output(ConsumerSchema),
  putOrganisationsIdConsumersKey: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/consumers/{key}',
      tags: ['all', 'organisations'],
      successDescription: 'PUT the same data as in POST.',
    })
    .input(
      v.object({
        id: v.string(),
        key: v.string(),
        baseUrl: URLSchema,
        description: v.optional(v.string()),
        name: v.string(),
        picture: v.optional(v.pipe(v.string(), v.description(''))),
        rights: v.object({ activated: v.optional(v.boolean(), false), right: v.string() }),
        url: URLSchema,
      }),
    ),
  deleteOrganisationsIdConsumersKey: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/consumers/{key}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteConsumer',
    })
    .input(v.object({ id: v.string(), key: v.string() })),
  getOrganisationsIdConsumersKeySecret: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumers/{key}/secret',
      tags: ['all', 'organisations'],
      successDescription: 'getConsumerSecret',
    })
    .input(v.object({ id: v.string(), key: v.string() }))
    .output(SecretSchema),
  getOrganisationsIdConsumptions: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumptions',
      tags: ['all', 'organisations'],
      successDescription: 'getAmount',
    })
    .input(
      v.object({
        id: v.string(),
        appId: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(ConsoSchema),
  getOrganisationsIdCredits: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/credits',
      tags: ['all', 'organisations'],
      successDescription: 'getAmount',
    })
    .input(v.object({ id: v.string() }))
    .output(CreditsSchema),
  getOrganisationsIdDeployments: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/deployments',
      tags: ['all', 'organisations'],
      successDescription: 'getDeploymentsForAllApps',
    })
    .input(v.object({ id: v.string() }))
    .output(DeploymentSummarySchema),
  getOrganisationsIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/instances',
      tags: ['all', 'organisations'],
      successDescription: 'getInstancesForAllApps',
    })
    .input(v.object({ id: v.string() }))
    .output(v.object({})),
  getOrganisationsIdMembers: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/members',
      tags: ['all', 'organisations'],
      successDescription: 'getOrganisationMembers',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(Schema1Schema)),
  postOrganisationsIdMembers: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/members',
      tags: ['all', 'organisations'],
      successDescription: 'addOrganisationMember',
    })
    .input(
      v.object({
        id: v.string(),
        invitationKey: v.optional(v.string()),
        email: v.string(),
        job: v.optional(v.string()),
        role: v.string(),
      }),
    ),
  putOrganisationsIdMembersUserId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/members/{userId}',
      tags: ['all', 'organisations'],
      successDescription: 'editOrganisationMember',
    })
    .input(
      v.object({
        id: v.string(),
        userId: v.string(),
        email: v.string(),
        job: v.optional(v.string()),
        role: v.string(),
      }),
    ),
  deleteOrganisationsIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/members/{userId}',
      tags: ['all', 'organisations'],
      successDescription: 'removeOrganisationMember',
    })
    .input(v.object({ id: v.string(), userId: v.string() })),
  getOrganisationsIdPaymentInfo: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payment-info',
      tags: ['all', 'organisations'],
      successDescription: 'getPaymentInfo',
    })
    .input(v.object({ id: v.string() })),
  getOrganisationsIdPaymentsBillings: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getInvoices',
    })
    .input(v.object({ id: v.string() })),
  postOrganisationsIdPaymentsBillings: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/payments/billings',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'buyDrops',
    })
    .input(v.object({ id: v.string() })),
  getOrganisationsIdPaymentsBillingsUnpaid: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/unpaid',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ id: v.string() })),
  getOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getInvoice',
    })
    .input(v.object({ id: v.string(), bid: v.string() })),
  putOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'choosePaymentProvider',
    })
    .input(v.object({ id: v.string(), bid: v.string() })),
  deleteOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'deletePurchaseOrder',
    })
    .input(v.object({ id: v.string(), bid: v.string() })),
  getOrganisationsIdPaymentsBillingsBidPdf: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/{bid}.pdf',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getPdfInvoice',
    })
    .input(v.object({ id: v.string(), bid: v.string(), token: v.optional(v.string()) })),
  getOrganisationsIdPaymentsFullpricePrice: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/fullprice/{price}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'priceWithTax',
    })
    .input(v.object({ id: v.string(), price: v.string() })),
  getOrganisationsIdPaymentsMethods: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/methods',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ id: v.string() })),
  postOrganisationsIdPaymentsMethods: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/payments/methods',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ id: v.string(), body: v.string() })),
  getOrganisationsIdPaymentsMethodsDefault: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/methods/default',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ id: v.string() })),
  putOrganisationsIdPaymentsMethodsDefault: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/methods/default',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(
      v.object({
        id: v.string(),
        deviceData: v.optional(v.string()),
        token: v.string(),
        type: v.picklist(['NEW_CARD', 'EXISTING_CARD']),
      }),
    ),
  deleteOrganisationsIdPaymentsMethodsMId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/methods/{mId}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ mId: v.string(), id: v.string() })),
  getOrganisationsIdPaymentsMonthlyinvoice: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/monthlyinvoice',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ id: v.string() })),
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/monthlyinvoice/maxcredit',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ id: v.string() })),
  getOrganisationsIdPaymentsRecurring: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/recurring',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ id: v.string() })),
  deleteOrganisationsIdPaymentsRecurring: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/recurring',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'deleteRecurrentPayment',
    })
    .input(v.object({ id: v.string() })),
  getPasswordForgotten: oc.route({
    method: 'GET',
    path: '/password_forgotten',
    tags: ['all', 'password_forgotten'],
    successDescription: 'getPasswordForgottenForm',
  }),
  postPasswordForgotten: oc
    .route({
      method: 'POST',
      path: '/password_forgotten',
      tags: ['all', 'password_forgotten'],
      successDescription: 'askForPasswordResetViaForm',
    })
    .input(v.object({ login: v.optional(v.string()), drop_tokens: v.optional(v.string()) })),
  getPasswordForgottenKey: oc
    .route({
      method: 'GET',
      path: '/password_forgotten/{key}',
      tags: ['all', 'password_forgotten'],
      successDescription: 'confirmPasswordResetRequest',
    })
    .input(v.object({ key: v.string() })),
  postPasswordForgottenKey: oc
    .route({
      method: 'POST',
      path: '/password_forgotten/{key}',
      tags: ['all', 'password_forgotten'],
      successDescription: 'resetPasswordForgotten',
    })
    .input(
      v.object({ key: v.string(), pass: v.optional(v.string()), pass2: v.optional(v.string()) }),
    ),
  getPaymentsAssetsPayButtonTokenButtonPng: oc
    .route({
      method: 'GET',
      path: '/payments/assets/pay_button/{token}/button.png',
      tags: ['all', 'payments'],
      successDescription: 'Status 200',
    })
    .input(v.object({ token: v.string() })),
  getPaymentsCouponsName: oc
    .route({
      method: 'GET',
      path: '/payments/coupons/{name}',
      tags: ['all', 'payments'],
      successDescription: 'getCoupon',
    })
    .input(v.object({ name: v.string() })),
  getPaymentsProviders: oc
    .route({
      method: 'GET',
      path: '/payments/providers',
      tags: ['all', 'payments'],
      successDescription: 'getAvailablePaymentProviders',
    })
    .output(v.array(PaymentProviderSchema)),
  getPaymentsTokensStripe: oc.route({
    method: 'GET',
    path: '/payments/tokens/stripe',
    tags: ['all', 'payments'],
    successDescription: 'getStripeToken',
  }),
  postPaymentsBidEndStripe: oc
    .route({
      method: 'POST',
      path: '/payments/{bid}/end/stripe',
      tags: ['all', 'payments'],
      successDescription: 'endPaymentWithStripe',
    })
    .input(v.object({ bid: v.string() })),
  getProductsAddonproviders: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders',
      tags: ['all', 'products'],
      successDescription: 'getAddonProviders',
    })
    .output(v.array(ProviderSchema)),
  getProductsAddonprovidersProviderId: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders/{provider_id}',
      tags: ['all', 'products'],
      successDescription: 'getAddonProvider',
    })
    .input(v.object({ provider_id: v.string() }))
    .output(ProviderSchema),
  getProductsAddonprovidersProviderIdVersions: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders/{provider_id}/versions',
      tags: ['all', 'products'],
      successDescription: 'Status 200',
    })
    .input(v.object({ provider_id: v.string() })),
  getProductsCountries: oc
    .route({
      method: 'GET',
      path: '/products/countries',
      tags: ['all', 'products'],
      successDescription: 'getCountries',
    })
    .output(CountrySchema),
  getProductsCountrycodes: oc
    .route({
      method: 'GET',
      path: '/products/countrycodes',
      tags: ['all', 'products'],
      successDescription: 'getCountryCodes',
    })
    .output(CountrySchema),
  getProductsInstances: oc
    .route({
      method: 'GET',
      path: '/products/instances',
      tags: ['all', 'products'],
      successDescription: 'getAvailableInstances',
    })
    .input(v.object({ for: v.optional(v.string()) }))
    .output(v.array(InstanceSchema)),
  getProductsInstancesTypeVersion: oc
    .route({
      method: 'GET',
      path: '/products/instances/{type}-{version}',
      tags: ['all', 'products'],
      successDescription: 'getAvailableInstance',
    })
    .input(
      v.object({
        type: v.string(),
        version: v.string(),
        for: v.optional(v.string()),
        app: v.optional(v.string()),
      }),
    )
    .output(InstanceSchema),
  getProductsMfaKinds: oc.route({
    method: 'GET',
    path: '/products/mfa_kinds',
    tags: ['all', 'products'],
    successDescription: 'Status 200',
  }),
  getProductsPackages: oc
    .route({
      method: 'GET',
      path: '/products/packages',
      tags: ['all', 'products'],
      successDescription: 'getAvailablePackages',
    })
    .input(
      v.object({
        coupon: v.optional(v.string()),
        orgaId: v.optional(v.string()),
        currency: v.optional(v.string()),
      }),
    ),
  getProductsPrices: oc.route({
    method: 'GET',
    path: '/products/prices',
    tags: ['all', 'products'],
    successDescription: 'getExchangeRates',
  }),
  getProductsZones: oc
    .route({
      method: 'GET',
      path: '/products/zones',
      tags: ['all', 'products'],
      successDescription: 'getZones',
    })
    .output(v.array(ZoneSchema)),
  getSelf: oc
    .route({
      method: 'GET',
      path: '/self',
      tags: ['all', 'self'],
      description: 'Get information about yourself',
      successDescription: 'getUser',
    })
    .output(UserSchema),
  putSelf: oc
    .route({ method: 'PUT', path: '/self', tags: ['all', 'self'], successDescription: 'editUser' })
    .input(WannabeUserSchema),
  deleteSelf: oc.route({
    method: 'DELETE',
    path: '/self',
    tags: ['all', 'self'],
    successDescription: 'deleteUser',
  }),
  getSelfAddons: oc
    .route({
      method: 'GET',
      path: '/self/addons',
      tags: ['all', 'addons', 'self'],
      summary: 'Addon',
      description: 'Get all the addons',
      successDescription: 'getAddons',
    })
    .output(v.array(AddonSchema)),
  postSelfAddons: oc
    .route({
      method: 'POST',
      path: '/self/addons',
      tags: ['all', 'addons', 'self'],
      successDescription: 'provisionAddon',
    })
    .input(WannabeAddonSchema),
  postSelfAddonsPreorders: oc
    .route({
      method: 'POST',
      path: '/self/addons/preorders',
      tags: ['all', 'addons', 'self'],
      successDescription: 'Status 200',
    })
    .input(WannabeAddonSchema),
  getSelfAddonsAddonId: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}',
      tags: ['all', 'addons', 'self'],
      summary: 'Specific addon',
      description: 'Get a specific addon',
      successDescription: 'getAddon',
    })
    .input(v.object({ addonId: v.string() }))
    .output(AddonSchema),
  putSelfAddonsAddonId: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'Update addon informations',
    })
    .input(
      v.object({
        addonId: v.string(),
        name: v.string(),
        payment: PaymentDataSchema,
        plan: v.string(),
        providerId: v.pipe(v.string(), v.description('')),
        region: v.string(),
      }),
    ),
  deleteSelfAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/self/addons/{addonId}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'deprovisionAddon',
    })
    .input(v.object({ addonId: v.string() })),
  getSelfAddonsAddonIdApplications: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/applications',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getApplicationsLinkedToAddon',
    })
    .input(v.object({ addonId: v.string() }))
    .output(v.array(ApplicationSchema)),
  getSelfAddonsAddonIdEnv: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/env',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getAddonEnv',
    })
    .input(v.object({ addonId: v.string() }))
    .output(v.array(ListEnvSchema)),
  putSelfAddonsAddonIdPlan: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}/plan',
      tags: ['all', 'addons', 'self'],
      successDescription: 'Update plan of an add-on.',
    })
    .input(
      v.object({
        addonId: v.string(),
        features: v.array(WannabePlanFeatureSchema),
        name: v.string(),
        price: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        slug: v.string(),
      }),
    ),
  getSelfAddonsAddonIdSso: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/sso',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getSSOData',
    })
    .input(v.object({ addonId: v.string() }))
    .output(SsoSchema),
  getSelfAddonsAddonIdTags: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/tags',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getAddonTags',
    })
    .input(v.object({ addonId: v.string() })),
  putSelfAddonsAddonIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'addAddonTag',
    })
    .input(v.object({ tag: v.string(), addonId: v.string(), body: v.string() })),
  deleteSelfAddonsAddonIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/self/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'deleteAddonTag',
    })
    .input(v.object({ tag: v.string(), addonId: v.string() })),
  getSelfApplications: oc
    .route({
      method: 'GET',
      path: '/self/applications',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplications',
    })
    .output(v.array(ApplicationSchema)),
  postSelfApplications: oc
    .route({
      method: 'POST',
      path: '/self/applications',
      tags: ['all', 'applications', 'self'],
      description:
        'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
      successDescription: 'addApplication',
    })
    .input(WannabeApplicationSchema),
  getSelfApplicationsAppId: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplication',
    })
    .input(v.object({ appId: v.string() }))
    .output(ApplicationSchema),
  putSelfApplicationsAppId: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplication',
    })
    .input(
      v.object({
        appId: v.string(),
        archived: v.optional(v.optional(v.boolean(), false)),
        cancelOnPush: v.optional(v.optional(v.boolean(), false)),
        deploy: v.string(),
        description: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        favourite: v.optional(v.optional(v.boolean(), false)),
        homogeneous: v.optional(v.optional(v.boolean(), false)),
        instanceType: v.optional(v.string()),
        instanceVariant: v.optional(v.string()),
        instanceVersion: v.optional(v.string()),
        maxFlavor: v.optional(v.string()),
        maxInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        minFlavor: v.optional(v.string()),
        minInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        name: v.string(),
        oauthApp: v.optional(WannabeOauthAppSchema),
        oauthAppId: v.optional(v.string()),
        oauthService: v.optional(v.string()),
        separateBuild: v.optional(v.optional(v.boolean(), false)),
        shutdownable: v.optional(v.optional(v.boolean(), false)),
        stickySessions: v.optional(v.optional(v.boolean(), false)),
        tags: v.optional(v.array(v.string())),
        zone: v.string(),
      }),
    ),
  deleteSelfApplicationsAppId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplication',
    })
    .input(v.object({ appId: v.string() })),
  getSelfApplicationsAppIdAddons: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getAddonsLinkedToApplication',
    })
    .input(v.object({ appId: v.string() }))
    .output(v.array(AddonSchema)),
  postSelfApplicationsAppIdAddons: oc
    .route({
      method: 'POST',
      path: '/self/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'linkAddonToApplication',
    })
    .input(v.object({ appId: v.string(), body: v.string() })),
  getSelfApplicationsAppIdAddonsEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/addons/env',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getEnvOfAddonsLinkedToApplication',
    })
    .input(v.object({ appId: v.string() }))
    .output(v.array(EnvSchema)),
  deleteSelfApplicationsAppIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/addons/{addonId}',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'unlinkAddonFromApplication',
    })
    .input(v.object({ appId: v.string(), addonId: v.string() })),
  putSelfApplicationsAppIdBranch: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/branch',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string() })),
  getSelfApplicationsAppIdBranches: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/branches',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string() })),
  putSelfApplicationsAppIdBuildflavor: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/buildflavor',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string() })),
  getSelfApplicationsAppIdDependencies: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependencies',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDependencies',
    })
    .input(v.object({ appId: v.string() }))
    .output(v.array(ApplicationSchema)),
  getSelfApplicationsAppIdDependenciesEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependencies/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Get env variables defined by application dependencies',
    })
    .input(v.object({ appId: v.string() })),
  putSelfApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addApplicationDependency',
    })
    .input(
      v.object({
        dependencyId: v.string(),
        appId: v.string(),
        archived: v.optional(v.optional(v.boolean(), false)),
        cancelOnPush: v.optional(v.optional(v.boolean(), false)),
        deploy: v.string(),
        description: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        favourite: v.optional(v.optional(v.boolean(), false)),
        homogeneous: v.optional(v.optional(v.boolean(), false)),
        instanceType: v.optional(v.string()),
        instanceVariant: v.optional(v.string()),
        instanceVersion: v.optional(v.string()),
        maxFlavor: v.optional(v.string()),
        maxInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        minFlavor: v.optional(v.string()),
        minInstances: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        name: v.string(),
        oauthApp: v.optional(WannabeOauthAppSchema),
        oauthAppId: v.optional(v.string()),
        oauthService: v.optional(v.string()),
        separateBuild: v.optional(v.optional(v.boolean(), false)),
        shutdownable: v.optional(v.optional(v.boolean(), false)),
        stickySessions: v.optional(v.optional(v.boolean(), false)),
        tags: v.optional(v.array(v.string())),
        zone: v.string(),
      }),
    ),
  deleteSelfApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplicationDependency',
    })
    .input(v.object({ dependencyId: v.string(), appId: v.string() })),
  getSelfApplicationsAppIdDependents: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependents',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDependents',
    })
    .input(v.object({ appId: v.string() }))
    .output(v.array(ApplicationSchema)),
  getSelfApplicationsAppIdDeployments: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/deployments',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDeployments',
    })
    .input(
      v.object({
        appId: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
        action: v.optional(v.string()),
      }),
    )
    .output(v.array(DeploymentSchema)),
  getSelfApplicationsAppIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/deployments/{deploymentId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string(), deploymentId: v.string() })),
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/deployments/{deploymentId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'cancelDeploy',
    })
    .input(v.object({ appId: v.string(), deploymentId: v.string() })),
  getSelfApplicationsAppIdEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnv',
    })
    .input(v.object({ appId: v.string() }))
    .output(v.array(ListEnvSchema)),
  putSelfApplicationsAppIdEnv: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnvironment',
    })
    .input(v.object({ appId: v.string(), name: v.string(), value: v.string() })),
  putSelfApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnv',
    })
    .input(
      v.object({ appId: v.string(), envName: v.string(), name: v.string(), value: v.string() }),
    ),
  deleteSelfApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'removeApplicationEnv',
    })
    .input(v.object({ appId: v.string(), envName: v.string() })),
  getSelfApplicationsAppIdExposedEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string() })),
  putSelfApplicationsAppIdExposedEnv: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ appId: v.string() })),
  getSelfApplicationsAppIdInstances: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationInstances',
    })
    .input(v.object({ appId: v.string() }))
    .output(v.array(InstanceSchema)),
  postSelfApplicationsAppIdInstances: oc
    .route({
      method: 'POST',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'redeployApplication',
    })
    .input(v.object({ appId: v.string(), commit: v.optional(v.string()) })),
  deleteSelfApplicationsAppIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'undeployApplication',
    })
    .input(v.object({ appId: v.string() })),
  getSelfApplicationsAppIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/instances/{instanceId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ instanceId: v.string(), appId: v.string() })),
  getSelfApplicationsAppIdTags: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/tags',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationTags',
    })
    .input(v.object({ appId: v.string() })),
  putSelfApplicationsAppIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addApplicationTag',
    })
    .input(v.object({ appId: v.string(), tag: v.string(), body: v.string() })),
  deleteSelfApplicationsAppIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplicationTag',
    })
    .input(v.object({ appId: v.string(), tag: v.string() })),
  getSelfApplicationsAppIdVhosts: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/vhosts',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getVhosts',
    })
    .input(v.object({ appId: v.string() }))
    .output(v.array(VhostSchema)),
  getSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getFavouriteVhost',
    })
    .input(v.object({ appId: v.string() }))
    .output(VhostSchema),
  putSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'markFavouriteVhost',
    })
    .input(v.object({ appId: v.string(), fqdn: v.string() })),
  deleteSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'unmarkFavouriteVhost',
    })
    .input(v.object({ appId: v.string() })),
  putSelfApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addVhost',
    })
    .input(v.object({ appId: v.string(), domain: v.string(), fqdn: v.string() })),
  deleteSelfApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'removeVhost',
    })
    .input(v.object({ appId: v.string(), domain: v.string() })),
  putSelfAvatar: oc
    .route({
      method: 'PUT',
      path: '/self/avatar',
      tags: ['all', 'self'],
      successDescription: 'setUserAvatar\nsetUserAvatarFromSource',
    })
    .input(AvatarSchema),
  putSelfChangePassword: oc
    .route({
      method: 'PUT',
      path: '/self/change_password',
      tags: ['all', 'self'],
      successDescription: 'changeUserPassword',
    })
    .output(ChangePasswordSchema),
  getSelfCliTokens: oc
    .route({
      method: 'GET',
      path: '/self/cli_tokens',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ cli_token: v.optional(v.string()) })),
  getSelfConfirmationEmail: oc.route({
    method: 'GET',
    path: '/self/confirmation_email',
    tags: ['all', 'self'],
    successDescription: 'getConfirmationEmail',
  }),
  getSelfConsumers: oc
    .route({
      method: 'GET',
      path: '/self/consumers',
      tags: ['all', 'self'],
      successDescription: 'getConsumers',
    })
    .output(v.array(ConsumerSchema)),
  postSelfConsumers: oc
    .route({
      method: 'POST',
      path: '/self/consumers',
      tags: ['all', 'self'],
      successDescription: 'createConsumer',
    })
    .input(WannabeConsumerSchema),
  getSelfConsumersKey: oc
    .route({
      method: 'GET',
      path: '/self/consumers/{key}',
      tags: ['all', 'self'],
      successDescription: 'getConsumer',
    })
    .input(v.object({ key: v.string() }))
    .output(ConsumerSchema),
  putSelfConsumersKey: oc
    .route({
      method: 'PUT',
      path: '/self/consumers/{key}',
      tags: ['all', 'self'],
      successDescription: 'PUT same consumer data as in POST.',
    })
    .input(
      v.object({
        key: v.string(),
        baseUrl: URLSchema,
        description: v.optional(v.string()),
        name: v.string(),
        picture: v.optional(v.pipe(v.string(), v.description(''))),
        rights: v.object({ activated: v.optional(v.boolean(), false), right: v.string() }),
        url: URLSchema,
      }),
    ),
  deleteSelfConsumersKey: oc
    .route({
      method: 'DELETE',
      path: '/self/consumers/{key}',
      tags: ['all', 'self'],
      successDescription: 'deleteConsumer',
    })
    .input(v.object({ key: v.string() })),
  getSelfConsumersKeySecret: oc
    .route({
      method: 'GET',
      path: '/self/consumers/{key}/secret',
      tags: ['all', 'self'],
      successDescription: 'getConsumerSecret',
    })
    .input(v.object({ key: v.string() }))
    .output(SecretSchema),
  getSelfConsumptions: oc
    .route({
      method: 'GET',
      path: '/self/consumptions',
      tags: ['all', 'self'],
      successDescription: 'getConsumptions',
    })
    .input(
      v.object({
        appId: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(ConsoSchema),
  getSelfCredits: oc
    .route({
      method: 'GET',
      path: '/self/credits',
      tags: ['all', 'self'],
      successDescription: 'getAmount',
    })
    .output(CreditsSchema),
  getSelfEmails: oc.route({
    method: 'GET',
    path: '/self/emails',
    tags: ['all', 'self'],
    successDescription: 'getEmailAddresses',
  }),
  putSelfEmailsEmail: oc
    .route({
      method: 'PUT',
      path: '/self/emails/{email}',
      tags: ['all', 'self'],
      successDescription: 'addEmailAddress',
    })
    .input(v.object({ email: v.string(), body: v.string() })),
  deleteSelfEmailsEmail: oc
    .route({
      method: 'DELETE',
      path: '/self/emails/{email}',
      tags: ['all', 'self'],
      successDescription: 'removeEmailAddress',
    })
    .input(v.object({ email: v.string() })),
  getSelfId: oc.route({
    method: 'GET',
    path: '/self/id',
    tags: ['all', 'self'],
    successDescription: 'getId',
  }),
  getSelfInstances: oc
    .route({
      method: 'GET',
      path: '/self/instances',
      tags: ['all', 'self'],
      successDescription: 'getInstancesForAllApps',
    })
    .output(v.array(InstanceSchema)),
  getSelfKeys: oc
    .route({
      method: 'GET',
      path: '/self/keys',
      tags: ['all', 'self'],
      successDescription: 'getSshKeys',
    })
    .output(v.array(KeySchema)),
  putSelfKeysKey: oc
    .route({
      method: 'PUT',
      path: '/self/keys/{key}',
      tags: ['all', 'self'],
      successDescription: 'addSshKey',
    })
    .input(v.object({ key: v.string(), body: v.string() })),
  deleteSelfKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/self/keys/{key}',
      tags: ['all', 'self'],
      successDescription: 'removeSshKey',
    })
    .input(v.object({ key: v.string() })),
  postSelfMfaKind: oc
    .route({
      method: 'POST',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ kind: v.string() })),
  putSelfMfaKind: oc
    .route({
      method: 'PUT',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ kind: v.string() })),
  deleteSelfMfaKind: oc
    .route({
      method: 'DELETE',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ kind: v.string() })),
  getSelfMfaKindBackupcodes: oc
    .route({
      method: 'GET',
      path: '/self/mfa/{kind}/backupcodes',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ kind: v.string() })),
  postSelfMfaKindConfirmation: oc
    .route({
      method: 'POST',
      path: '/self/mfa/{kind}/confirmation',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(v.object({ kind: v.string() })),
  getSelfPaymentInfo: oc.route({
    method: 'GET',
    path: '/self/payment-info',
    tags: ['all', 'self'],
    successDescription: 'getPaymentInfo',
  }),
  getSelfPaymentsBillings: oc.route({
    method: 'GET',
    path: '/self/payments/billings',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getInvoices',
  }),
  postSelfPaymentsBillings: oc.route({
    method: 'POST',
    path: '/self/payments/billings',
    tags: ['all', 'payments', 'self'],
    successDescription: 'buyDrops',
  }),
  getSelfPaymentsBillingsBid: oc
    .route({
      method: 'GET',
      path: '/self/payments/billings/{bid}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'getInvoice',
    })
    .input(v.object({ bid: v.string() })),
  putSelfPaymentsBillingsBid: oc
    .route({
      method: 'PUT',
      path: '/self/payments/billings/{bid}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'choosePaymentProvider',
    })
    .input(v.object({ bid: v.string() })),
  deleteSelfPaymentsBillingsBid: oc
    .route({
      method: 'DELETE',
      path: '/self/payments/billings/{bid}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'deletePurchaseOrder',
    })
    .input(v.object({ bid: v.string() })),
  getSelfPaymentsBillingsBidPdf: oc
    .route({
      method: 'GET',
      path: '/self/payments/billings/{bid}.pdf',
      tags: ['all', 'payments', 'self'],
      successDescription: 'getPdfInvoice',
    })
    .input(v.object({ bid: v.string(), token: v.optional(v.string()) })),
  getSelfPaymentsFullpricePrice: oc
    .route({
      method: 'GET',
      path: '/self/payments/fullprice/{price}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'priceWithTax',
    })
    .input(v.object({ price: v.string() })),
  getSelfPaymentsMethods: oc.route({
    method: 'GET',
    path: '/self/payments/methods',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getUserPaymentMethods',
  }),
  postSelfPaymentsMethods: oc.route({
    method: 'POST',
    path: '/self/payments/methods',
    tags: ['all', 'payments', 'self'],
    successDescription: 'addUserMethod',
  }),
  getSelfPaymentsMethodsDefault: oc.route({
    method: 'GET',
    path: '/self/payments/methods/default',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  }),
  putSelfPaymentsMethodsDefault: oc.route({
    method: 'PUT',
    path: '/self/payments/methods/default',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  }),
  deleteSelfPaymentsMethodsMId: oc
    .route({
      method: 'DELETE',
      path: '/self/payments/methods/{mId}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'deleteUserCard',
    })
    .input(v.object({ mId: v.string() })),
  getSelfPaymentsMonthlyinvoice: oc.route({
    method: 'GET',
    path: '/self/payments/monthlyinvoice',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  }),
  putSelfPaymentsMonthlyinvoiceMaxcredit: oc.route({
    method: 'PUT',
    path: '/self/payments/monthlyinvoice/maxcredit',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  }),
  getSelfPaymentsRecurring: oc.route({
    method: 'GET',
    path: '/self/payments/recurring',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  }),
  deleteSelfPaymentsRecurring: oc.route({
    method: 'DELETE',
    path: '/self/payments/recurring',
    tags: ['all', 'payments', 'self'],
    successDescription: 'deleteRecurrentPayment',
  }),
  getSelfPaymentsTokensStripe: oc.route({
    method: 'GET',
    path: '/self/payments/tokens/stripe',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  }),
  getSelfTokens: oc
    .route({
      method: 'GET',
      path: '/self/tokens',
      tags: ['all', 'self'],
      successDescription: 'getSelfTokens',
    })
    .output(v.array(TokenSchema)),
  deleteSelfTokens: oc.route({
    method: 'DELETE',
    path: '/self/tokens',
    tags: ['all', 'self'],
    successDescription: 'revokeAllTokens',
  }),
  deleteSelfTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/self/tokens/{token}',
      tags: ['all', 'self'],
      successDescription: 'revokeToken',
    })
    .input(v.object({ token: v.string() })),
  getSelfValidateEmail: oc
    .route({
      method: 'GET',
      path: '/self/validate_email',
      tags: ['all', 'self'],
      successDescription: 'validateEmail',
    })
    .input(v.object({ validationKey: v.optional(v.string()) })),
  getSummary: oc
    .route({ method: 'GET', path: '/summary', tags: ['all'], successDescription: 'getSummary' })
    .output(SummarySchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['all', 'users'],
      successDescription: 'createUser\ncreateUserFromForm',
    })
    .input(
      v.object({
        invitationKey: v.optional(v.string()),
        addonBetaInvitationKey: v.optional(v.string()),
        email: v.optional(v.string()),
        pass: v.optional(v.string()),
        url_next: v.optional(v.string()),
        terms: v.optional(v.string()),
        address: v.optional(v.string()),
        city: v.optional(v.string()),
        country: v.optional(v.string()),
        lang: v.optional(v.string()),
        name: v.optional(v.string()),
        password: v.string(),
        phone: v.optional(v.string()),
        zipcode: v.optional(v.string()),
      }),
    ),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['all', 'users'],
      successDescription: 'getUser',
    })
    .input(v.object({ id: v.string() }))
    .output(UserSchema),
  getUsersIdApplications: oc
    .route({
      method: 'GET',
      path: '/users/{id}/applications',
      tags: ['all', 'applications', 'users'],
      successDescription: 'getApplications',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(ApplicationSchema)),
  getUsersUserIdGitInfo: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/git-info',
      tags: ['all', 'users'],
      successDescription: 'getGitInfo',
    })
    .input(v.object({ userId: v.string() })),
  postV2ProvidersAddonMatomoResources: oc.route({
    method: 'POST',
    path: '/v2/providers/addon-matomo/resources',
    tags: ['all'],
    summary: 'Create Matomo addon',
    successStatus: 201,
  }),
  deleteV2ProvidersAddonMatomoResourcesMatomoId: oc
    .route({
      method: 'DELETE',
      path: '/v2/providers/addon-matomo/resources/{matomoId}',
      tags: ['all'],
      summary: 'Delete Matomo addon',
      successStatus: 204,
    })
    .input(v.object({ matomoId: v.string() })),
  getV3LogsAppId: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}',
      tags: ['all', 'logs'],
      description: 'Fetch the logs for a given application',
    })
    .input(v.object({ appId: v.string() })),
  getV3LogsAppIdDrains: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
    })
    .input(v.object({ appId: v.string() })),
  postV3LogsAppIdDrains: oc
    .route({
      method: 'POST',
      path: '/v3/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      successStatus: 201,
    })
    .input(v.object({ appId: v.string() })),
  getV3LogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
    })
    .input(v.object({ appId: v.string() })),
  deleteV3LogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'DELETE',
      path: '/v3/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      successStatus: 204,
    })
    .input(v.object({ appId: v.string() })),
  getV3LogsAppIdLogsChunked: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/logs-chunked',
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
    })
    .input(v.object({ appId: v.string() })),
  getV3LogsAppIdLogsSocket: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/logs-socket',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
    })
    .input(v.object({ appId: v.string() })),
  getV4AddonProvidersAddonMatomoAddonsMatomoId: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/addon-matomo/addons/{matomoId}',
      tags: ['all', 'addons'],
      summary: 'Get Matomo addon',
    })
    .input(v.object({ matomoId: v.string() })),
  getV4AddonProvidersAddonMatomoTokenValidate: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/addon-matomo/token/validate',
      tags: ['all'],
      summary: 'Validate a keycloak token',
    })
    .input(v.object({ keycloakToken: v.optional(v.string()) })),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderId: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}',
      tags: ['all', 'addons'],
      summary: 'Get Addon provider configuration',
      successDescription: 'requested config provider object',
    })
    .input(v.object({ configurationProviderId: v.string() }))
    .output(AddonConfigProviderViewSchema),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
      tags: ['all', 'addons'],
      summary: "Get provider's addon environment",
      successDescription: 'config provider environment variables',
    })
    .input(v.object({ configurationProviderId: v.string() }))
    .output(v.array(EnvVarSchema)),
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: oc
    .route({
      method: 'PUT',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
      tags: ['all', 'addons'],
      summary: "Update provider's addon environment",
      successDescription: 'updated config providers environment variables',
    })
    .input(v.object({ configurationProviderId: v.string() }))
    .output(v.array(EnvVarSchema)),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List Network Groups',
      description: 'Lists Network Groups from an owner.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string() }))
    .output(v.array(NetworkGroupSchema)),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: oc
    .route({
      method: 'POST',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Create Network Group',
      description: 'Creates a Network Group.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string() }))
    .output(NetworkGroupSchema),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Get Network Group',
      description: 'Gets details of a Network Group.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .output(NetworkGroupSchema),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: oc
    .route({
      method: 'DELETE',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Delete Network Group',
      description: 'Deletes a Network Group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() })),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers: oc
    .route({
      method: 'POST',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Add external peer',
      description: 'Adds an external peer to a Network Group.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .output(PeerSchema),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId: oc
    .route({
      method: 'DELETE',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers/{peerId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Remove external peer',
      description: 'Removes an external peer from a Network Group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() })),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List members',
      description: 'Lists members in a Network Group.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .output(v.array(Schema1Schema)),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: oc
    .route({
      method: 'POST',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Add member',
      description: 'Adds a member to a Network Group.',
      successStatus: 202,
    })
    .input(
      v.object({
        ownerId: v.string(),
        networkGroupId: v.string(),
        email: v.string(),
        job: v.optional(v.string()),
        role: v.string(),
      }),
    ),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Get member',
      description: 'Gets details of a Network Group member.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() }))
    .output(Schema1Schema),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Remove member',
      description: 'Removes a member from a Network Group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() })),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List peers',
      description: 'Lists peers in a Network Group.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .output(v.array(PeerSchema)),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Get peer',
      description: 'Gets details of a Network Group peer.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }))
    .output(PeerSchema),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: oc
    .route({
      method: 'DELETE',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Remove peer',
      description: 'Removes a peer from a Network Group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() })),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration:
    oc
      .route({
        method: 'GET',
        path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration',
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Get WireGuard® configuration',
        description:
          'Gets the current WireGuard® tunnel configuration file for a Network Group peer.',
        successDescription: 'Success',
      })
      .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }))
      .output(WireGuardConfigurationSchema),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream:
    oc
      .route({
        method: 'GET',
        path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration/stream',
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Get WireGuard® configuration',
        description:
          'Gets the current WireGuard® tunnel configuration file for a Network Group peer as a Server Sent Event.',
        successDescription: 'Success',
      })
      .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() })),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/stream',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Network Group SSE',
      description: 'Retrieves the current Network Group details as a Server Sent Event.',
      successDescription: 'Success',
    })
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() })),
  postVendorAddons: oc.route({
    method: 'POST',
    path: '/vendor//addons',
    tags: ['all', 'addons', 'vendor'],
    successDescription: 'Status 200',
  }),
  getVendorAppsAddonIdLogscollector: oc
    .route({
      method: 'GET',
      path: '/vendor//apps/{addonId}/logscollector',
      tags: ['all', 'vendor'],
      successDescription: 'Status 200',
    })
    .input(v.object({ addonId: v.string() })),
  getVendorApps: oc
    .route({
      method: 'GET',
      path: '/vendor/apps',
      tags: ['all', 'vendor'],
      successDescription: 'listApps',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(ApplicationSchema)),
  getVendorAppsAddonId: oc
    .route({
      method: 'GET',
      path: '/vendor/apps/{addonId}',
      tags: ['all', 'vendor'],
      successDescription: 'getApplicationInfo',
    })
    .input(v.object({ addonId: v.string() })),
  putVendorAppsAddonId: oc
    .route({
      method: 'PUT',
      path: '/vendor/apps/{addonId}',
      tags: ['all', 'vendor'],
      successDescription: 'editApplicationConfiguration',
    })
    .input(v.object({ addonId: v.string() })),
  postVendorAppsAddonIdConsumptions: oc
    .route({
      method: 'POST',
      path: '/vendor/apps/{addonId}/consumptions',
      tags: ['all', 'vendor'],
      successDescription: 'Status 200',
    })
    .input(v.object({ addonId: v.string(), cost: v.number() })),
  putVendorAppsAddonIdMigrationCallback: oc
    .route({
      method: 'PUT',
      path: '/vendor/apps/{addonId}/migration_callback',
      tags: ['all', 'vendor'],
      successDescription: 'Status 200',
    })
    .input(
      v.object({
        addonId: v.string(),
        plan_id: v.optional(v.string()),
        region: v.optional(v.string()),
      }),
    ),
}
