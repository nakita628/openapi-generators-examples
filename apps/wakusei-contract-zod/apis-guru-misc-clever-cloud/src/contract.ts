import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ appId: z.string(), token: z.string().exactOptional() })),
  putApplicationAppIdEnvironment: oc
    .route({
      method: 'PUT',
      path: '/application/{appId}/environment',
      tags: ['all'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), token: z.string().exactOptional() })),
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
    .output(z.array(ApplicationSchema)),
  getGithubCallback: oc
    .route({
      method: 'GET',
      path: '/github/callback',
      tags: ['all', 'github'],
      successDescription: 'githubCallback',
    })
    .input(
      z.object({
        code: z.string().exactOptional(),
        state: z.string().exactOptional(),
        error: z.string().exactOptional(),
        error_description: z.string().exactOptional(),
        error_uri: z.string().exactOptional(),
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
    .output(z.array(KeySchema)),
  getGithubLink: oc
    .route({
      method: 'GET',
      path: '/github/link',
      tags: ['all', 'github'],
      successDescription: 'linkGithub',
    })
    .input(
      z.object({
        transactionId: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
      }),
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
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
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
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
    ),
  postGithubSignup: oc
    .route({
      method: 'POST',
      path: '/github/signup',
      tags: ['all', 'github'],
      successDescription: 'finsihGithubSignup',
    })
    .input(
      z.object({
        transactionId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        otherId: z.string().exactOptional(),
        otherEmail: z.string().exactOptional(),
        password: z.string().exactOptional(),
        autoLink: z.string().exactOptional(),
        terms: z.string().exactOptional(),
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
    .input(z.object({ appId: z.string() })),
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
    .input(z.object({ drainId: z.string() })),
  getLogsLogsChunkedAppId: oc
    .route({
      method: 'GET',
      path: '/logs/logs-chunked/{appId}',
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
    })
    .input(z.object({ appId: z.string(), download: z.stringbool().exactOptional() })),
  getLogsLogsSocketAppId: oc
    .route({
      method: 'GET',
      path: '/logs/logs-socket/{appId}',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
    })
    .input(
      z.object({
        appId: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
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
      z.object({
        appId: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
      }),
    ),
  getLogsAppIdDrains: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
    })
    .input(z.object({ appId: z.string() })),
  postLogsAppIdDrains: oc
    .route({
      method: 'POST',
      path: '/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      successStatus: 201,
    })
    .input(z.object({ appId: z.string() })),
  getLogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
    })
    .input(z.object({ appId: z.string() })),
  deleteLogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'DELETE',
      path: '/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      successStatus: 204,
    })
    .input(z.object({ appId: z.string() })),
  getLogsAppIdSse: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/sse',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
    })
    .input(z.object({ appId: z.string() })),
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
    .input(z.object({ ownerId: z.string() })),
  postNotificationsEmailhooksOwnerId: oc
    .route({
      method: 'POST',
      path: '/notifications/emailhooks/{ownerId}',
      tags: ['all'],
      description: 'create a hook for e-mail notifications',
      successStatus: 201,
    })
    .input(z.object({ ownerId: z.string() })),
  putNotificationsEmailhooksOwnerIdId: oc
    .route({
      method: 'PUT',
      path: '/notifications/emailhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'edit an e-mail hook',
    })
    .input(z.object({ ownerId: z.string() })),
  deleteNotificationsEmailhooksOwnerIdId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/emailhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'delete an e-mail hook',
      successStatus: 204,
    })
    .input(z.object({ ownerId: z.string() })),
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
    .input(z.object({ ownerId: z.string() })),
  postNotificationsWebhooksOwnerId: oc
    .route({
      method: 'POST',
      path: '/notifications/webhooks/{ownerId}',
      tags: ['all'],
      description: 'create a hook for notifications',
      successStatus: 201,
    })
    .input(z.object({ ownerId: z.string() })),
  putNotificationsWebhooksOwnerIdId: oc
    .route({
      method: 'PUT',
      path: '/notifications/webhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'edit a hook',
    })
    .input(z.object({ ownerId: z.string() })),
  deleteNotificationsWebhooksOwnerIdId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/webhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'delete a hook',
      successStatus: 204,
    })
    .input(z.object({ ownerId: z.string() })),
  postOauthAccessToken: oc
    .route({
      method: 'POST',
      path: '/oauth/access_token',
      tags: ['all', 'oauth'],
      successDescription: 'postAccessTokenRequest',
    })
    .input(
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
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
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    ),
  getOauthAuthorize: oc
    .route({
      method: 'GET',
      path: '/oauth/authorize',
      tags: ['all', 'oauth'],
      successDescription: 'authorizeForm',
    })
    .input(z.object({ oauth_token: z.string().exactOptional() })),
  postOauthAuthorize: oc
    .route({
      method: 'POST',
      path: '/oauth/authorize',
      tags: ['all', 'oauth'],
      successDescription: 'authorizeToken',
    })
    .input(
      z.object({
        almighty: z.string().exactOptional(),
        access_organisations: z.string().exactOptional(),
        manage_organisations: z.string().exactOptional(),
        manage_organisations_services: z.string().exactOptional(),
        manage_organisations_applications: z.string().exactOptional(),
        manage_organisations_members: z.string().exactOptional(),
        access_organisations_bills: z.string().exactOptional(),
        access_organisations_credit_count: z.string().exactOptional(),
        access_organisations_consumption_statistics: z.string().exactOptional(),
        access_personal_information: z.string().exactOptional(),
        manage_personal_information: z.string().exactOptional(),
        manage_ssh_keys: z.string().exactOptional(),
        manage_services: z.string().exactOptional(),
        manage_applications: z.string().exactOptional(),
        access_bills: z.string().exactOptional(),
        access_credit_count: z.string().exactOptional(),
        access_consumption_statistics: z.string().exactOptional(),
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
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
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
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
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
    .input(z.object({ type: z.string() })),
  getOrganisations: oc
    .route({
      method: 'GET',
      path: '/organisations',
      tags: ['all', 'organisations'],
      successDescription: 'getUserOrganisations',
    })
    .input(z.object({ user: z.string().exactOptional() }))
    .output(z.array(OrganisationSchema)),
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
    .input(z.object({ id: z.string() }))
    .output(OrganisationSchema),
  putOrganisationsId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}',
      tags: ['all', 'organisations'],
      successDescription: 'editOrganisation',
    })
    .input(
      z.object({
        id: z.string(),
        VAT: z.string().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address of the organisation.' })
          .exactOptional(),
        city: z.string().meta({ description: 'The city of the organisation.' }).exactOptional(),
        company: z
          .string()
          .meta({ description: "The company's name of the organisation." })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'The country of the organisation.' })
          .exactOptional(),
        description: z.string().meta({ description: 'The description of the organisation.' }),
        name: z.string().meta({ description: 'The name of the organisation.' }),
        zipcode: z
          .string()
          .meta({ description: "The zipcode of the city's organisation." })
          .exactOptional(),
      }),
    ),
  deleteOrganisationsId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteOrganisation',
    })
    .input(z.object({ id: z.string() })),
  getOrganisationsIdAddonproviders: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders',
      tags: ['all', 'organisations'],
      successDescription: 'Get all informations about all providers.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(ProviderSchema)),
  postOrganisationsIdAddonproviders: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders',
      tags: ['all', 'organisations'],
      successDescription: 'createProvider',
    })
    .input(z.object({ id: z.string(), api: WannabeAddonProviderAPISchema, name: z.string() })),
  getOrganisationsIdAddonprovidersProviderId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}',
      tags: ['all', 'organisations'],
      successDescription: 'Get all informations about given provider.',
    })
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .output(ProviderSchema),
  putOrganisationsIdAddonprovidersProviderId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}',
      tags: ['all', 'organisations'],
      successDescription: 'updateProviderInfos',
    })
    .input(
      z.object({
        id: z.string(),
        providerId: z.string(),
        api: WannabeAddonProviderAPISchema,
        name: z.string(),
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
    .input(z.object({ id: z.string(), providerId: z.string() })),
  getOrganisationsIdAddonprovidersProviderIdFeatures: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/features',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderFeatures',
    })
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .output(z.array(FeatureSchema)),
  postOrganisationsIdAddonprovidersProviderIdFeatures: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/features',
      tags: ['all', 'organisations'],
      successDescription: 'addProviderFeature',
    })
    .input(
      z.object({
        id: z.string(),
        providerId: z.string(),
        name: z.string(),
        type: z.string().meta({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}/features/{featureId}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteProviderFeature',
    })
    .input(z.object({ id: z.string(), featureId: z.string(), providerId: z.string() })),
  getOrganisationsIdAddonprovidersProviderIdPlans: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/plans',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderPlans',
    })
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .output(z.array(PlanSchema)),
  postOrganisationsIdAddonprovidersProviderIdPlans: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/plans',
      tags: ['all', 'organisations'],
      successDescription: 'addProviderPlan',
    })
    .input(
      z.object({
        id: z.string(),
        providerId: z.string(),
        features: z.array(WannabePlanFeatureSchema),
        name: z.string(),
        price: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        slug: z.string(),
      }),
    ),
  getOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderPlan',
    })
    .input(z.object({ id: z.string(), providerId: z.string(), planId: z.string() }))
    .output(PlanSchema),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'editProviderPlan',
    })
    .input(
      z.object({
        id: z.string(),
        providerId: z.string(),
        planId: z.string(),
        features: z.array(WannabePlanFeatureSchema),
        name: z.string(),
        price: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        slug: z.string(),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteProviderPlan',
    })
    .input(z.object({ id: z.string(), providerId: z.string(), planId: z.string() })),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
      tags: ['all', 'organisations'],
      successDescription: 'editProviderPlanFeature',
    })
    .input(
      z.object({
        id: z.string(),
        featureName: z.string(),
        providerId: z.string(),
        planId: z.string(),
        name: z.string(),
        type: z.string(),
        value: z.string(),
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
      z.object({
        id: z.string(),
        featureName: z.string(),
        providerId: z.string(),
        planId: z.string(),
      }),
    ),
  getOrganisationsIdAddonprovidersProviderIdSso: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/sso',
      tags: ['all', 'organisations'],
      successDescription: 'getSSOData',
    })
    .input(z.object({ providerId: z.string(), id: z.string() }))
    .output(AddonProviderSsoSchema),
  getOrganisationsIdAddonprovidersProviderIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/tags',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderTags',
    })
    .input(z.object({ id: z.string(), providerId: z.string() })),
  postOrganisationsIdAddonprovidersProviderIdTesters: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/testers',
      tags: ['all', 'organisations'],
      successDescription: 'addBetaTester',
    })
    .input(z.object({ id: z.string(), providerId: z.string() })),
  getOrganisationsIdAddons: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddons',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(AddonSchema)),
  postOrganisationsIdAddons: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addons',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'provisionAddon',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        payment: PaymentDataSchema,
        plan: z.string(),
        providerId: z.string().meta({ description: '' }),
        region: z.string(),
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
      z.object({
        id: z.string(),
        name: z.string(),
        payment: PaymentDataSchema,
        plan: z.string(),
        providerId: z.string().meta({ description: '' }),
        region: z.string(),
      }),
    ),
  getOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddon',
    })
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(AddonSchema),
  putOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'Update addon information',
    })
    .input(
      z.object({
        id: z.string(),
        addonId: z.string(),
        name: z.string(),
        payment: PaymentDataSchema,
        plan: z.string(),
        providerId: z.string().meta({ description: '' }),
        region: z.string(),
      }),
    ),
  deleteOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'deprovisionAddon',
    })
    .input(z.object({ id: z.string(), addonId: z.string() })),
  getOrganisationsIdAddonsAddonIdApplications: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/applications',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getApplicationsLinkedToAddon',
    })
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(z.array(ApplicationSchema)),
  getOrganisationsIdAddonsAddonIdEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/env',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddonEnv',
    })
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(z.array(ListEnvSchema)),
  getOrganisationsIdAddonsAddonIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/instances',
      tags: ['all', 'addons', 'organisations'],
      summary: 'List instances for this add-on.',
      successDescription: 'The instance list',
    })
    .input(
      z.object({
        id: z.string(),
        addonId: z.string(),
        deploymentId: z.string().exactOptional(),
        withDeleted: z.string().exactOptional(),
      }),
    )
    .output(z.array(SupernovaInstanceViewSchema).meta({ description: 'List of instances.' })),
  getOrganisationsIdAddonsAddonIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a specific instance for {addonId}',
      successDescription: 'An instance',
    })
    .input(z.object({ instanceId: z.string(), id: z.string(), addonId: z.string() }))
    .output(SupernovaInstanceViewSchema),
  getOrganisationsIdAddonsAddonIdMigrations: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/migrations',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get past migrations from add-on.',
      successDescription: 'List of migrations',
    })
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(z.array(AddonMigrationSchema)),
  postOrganisationsIdAddonsAddonIdMigrations: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addons/{addonId}/migrations',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Start a new add-on migration',
      successDescription: 'Migration has started.',
    })
    .input(
      z.object({
        id: z.string(),
        addonId: z.string(),
        planId: z
          .string()
          .meta({
            description: 'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
          })
          .exactOptional(),
        region: z
          .string()
          .meta({ description: 'New region. E.g. "EU", "US", "Par2"' })
          .exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'The output of the POST to the add-on API.' })),
  getOrganisationsIdAddonsAddonIdMigrationsMigrationId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a given migration',
      successDescription: 'The migration object',
    })
    .input(z.object({ migrationId: z.string(), id: z.string(), addonId: z.string() }))
    .output(AddonMigrationSchema),
  getOrganisationsIdAddonsAddonIdSso: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/sso',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getSSOData',
    })
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(SsoSchema),
  getOrganisationsIdAddonsAddonIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/tags',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddonTags',
    })
    .input(z.object({ id: z.string(), addonId: z.string() })),
  putOrganisationsIdAddonsAddonIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'addAddonTag',
    })
    .input(z.object({ id: z.string(), tag: z.string(), addonId: z.string(), body: z.string() })),
  deleteOrganisationsIdAddonsAddonIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'deleteAddonTag',
    })
    .input(z.object({ id: z.string(), tag: z.string(), addonId: z.string() })),
  getOrganisationsIdApplications: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getAllApplications',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(ApplicationSchema)),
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
      z.object({
        id: z.string(),
        archived: z.boolean().default(false).exactOptional(),
        cancelOnPush: z.boolean().default(false).exactOptional(),
        deploy: z.string(),
        description: z.string().exactOptional(),
        enabled: z.boolean().default(false),
        favourite: z.boolean().default(false).exactOptional(),
        homogeneous: z.boolean().default(false).exactOptional(),
        instanceType: z.string().exactOptional(),
        instanceVariant: z.string().exactOptional(),
        instanceVersion: z.string().exactOptional(),
        maxFlavor: z.string().exactOptional(),
        maxInstances: z.int32(),
        minFlavor: z.string().exactOptional(),
        minInstances: z.int32(),
        name: z.string(),
        oauthApp: WannabeOauthAppSchema.exactOptional(),
        oauthAppId: z.string().exactOptional(),
        oauthService: z.string().exactOptional(),
        separateBuild: z.boolean().default(false).exactOptional(),
        shutdownable: z.boolean().default(false).exactOptional(),
        stickySessions: z.boolean().default(false).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        zone: z.string(),
      }),
    ),
  getOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(ApplicationSchema),
  putOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplication',
    })
    .input(
      z.object({
        id: z.string(),
        appId: z.string(),
        archived: z.boolean().default(false).exactOptional(),
        cancelOnPush: z.boolean().default(false).exactOptional(),
        deploy: z.string(),
        description: z.string().exactOptional(),
        enabled: z.boolean().default(false),
        favourite: z.boolean().default(false).exactOptional(),
        homogeneous: z.boolean().default(false).exactOptional(),
        instanceType: z.string().exactOptional(),
        instanceVariant: z.string().exactOptional(),
        instanceVersion: z.string().exactOptional(),
        maxFlavor: z.string().exactOptional(),
        maxInstances: z.int32(),
        minFlavor: z.string().exactOptional(),
        minInstances: z.int32(),
        name: z.string(),
        oauthApp: WannabeOauthAppSchema.exactOptional(),
        oauthAppId: z.string().exactOptional(),
        oauthService: z.string().exactOptional(),
        separateBuild: z.boolean().default(false).exactOptional(),
        shutdownable: z.boolean().default(false).exactOptional(),
        stickySessions: z.boolean().default(false).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        zone: z.string(),
      }),
    ),
  deleteOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string() })),
  getOrganisationsIdApplicationsAppIdAddons: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getAddonsLinkedToApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(AddonSchema)),
  postOrganisationsIdApplicationsAppIdAddons: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'linkAddonToApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string(), body: z.string() })),
  getOrganisationsIdApplicationsAppIdAddonsEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/addons/env',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getEnvOfAddonsLinkedToApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(EnvSchema)),
  deleteOrganisationsIdApplicationsAppIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/addons/{addonId}',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'unlinkAddonFromApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string(), addonId: z.string() })),
  putOrganisationsIdApplicationsAppIdBranch: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/branch',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), id: z.string() })),
  getOrganisationsIdApplicationsAppIdBranches: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/branches',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), id: z.string() })),
  putOrganisationsIdApplicationsAppIdBuildflavor: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/buildflavor',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), id: z.string() })),
  getOrganisationsIdApplicationsAppIdDependencies: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependencies',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDependencies',
    })
    .input(z.object({ appId: z.string(), id: z.string() }))
    .output(z.array(ApplicationSchema)),
  getOrganisationsIdApplicationsAppIdDependenciesEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependencies/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Get env variables defined by application dependencies',
    })
    .input(z.object({ appId: z.string(), id: z.string() })),
  putOrganisationsIdApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addApplicationDependency',
    })
    .input(
      z.object({ dependencyId: z.string(), appId: z.string(), id: z.string(), body: z.string() }),
    ),
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplicationDependency',
    })
    .input(z.object({ dependencyId: z.string(), appId: z.string(), id: z.string() })),
  getOrganisationsIdApplicationsAppIdDependents: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependents',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDependents',
    })
    .input(z.object({ appId: z.string(), id: z.string() }))
    .output(z.array(ApplicationSchema)),
  getOrganisationsIdApplicationsAppIdDeployments: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/deployments',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDeploymentsForOrga',
    })
    .input(
      z.object({
        id: z.string(),
        appId: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        action: z.string().exactOptional(),
      }),
    )
    .output(z.array(DeploymentSchema)),
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), deploymentId: z.string(), id: z.string() })),
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDeploymentsForOrga',
    })
    .input(z.object({ id: z.string(), appId: z.string(), deploymentId: z.string() })),
  getOrganisationsIdApplicationsAppIdEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationEnv',
    })
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(ListEnvSchema)),
  putOrganisationsIdApplicationsAppIdEnv: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplicationEnvironment',
    })
    .input(z.object({ id: z.string(), appId: z.string(), name: z.string(), value: z.string() })),
  putOrganisationsIdApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplicationEnv',
    })
    .input(
      z.object({
        id: z.string(),
        appId: z.string(),
        envName: z.string(),
        name: z.string(),
        value: z.string(),
      }),
    ),
  deleteOrganisationsIdApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'removeApplicationEnv',
    })
    .input(z.object({ id: z.string(), appId: z.string(), envName: z.string() })),
  getOrganisationsIdApplicationsAppIdExposedEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), id: z.string() })),
  putOrganisationsIdApplicationsAppIdExposedEnv: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), id: z.string() })),
  getOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationInstances',
    })
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(AppInstanceSchema)),
  postOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'redeployApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string(), commit: z.string().exactOptional() })),
  deleteOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'undeployApplication',
    })
    .input(z.object({ id: z.string(), appId: z.string() })),
  getOrganisationsIdApplicationsAppIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/instances/{instanceId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(z.object({ instanceId: z.string(), appId: z.string(), id: z.string() })),
  getOrganisationsIdApplicationsAppIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/tags',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationTags',
    })
    .input(z.object({ id: z.string(), appId: z.string() })),
  putOrganisationsIdApplicationsAppIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addApplicationTag',
    })
    .input(z.object({ id: z.string(), appId: z.string(), tag: z.string(), body: z.string() })),
  deleteOrganisationsIdApplicationsAppIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplicationTag',
    })
    .input(z.object({ id: z.string(), appId: z.string(), tag: z.string() })),
  getOrganisationsIdApplicationsAppIdVhosts: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/vhosts',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getVhosts',
    })
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(VhostSchema)),
  getOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getFavouriteVhost',
    })
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(VhostSchema),
  putOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'markFavouriteVhost',
    })
    .input(z.object({ id: z.string(), appId: z.string(), fqdn: z.string() })),
  deleteOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'unmarkFavouriteVhost',
    })
    .input(z.object({ id: z.string(), appId: z.string() })),
  putOrganisationsIdApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addVhost',
    })
    .input(z.object({ id: z.string(), appId: z.string(), domain: z.string(), fqdn: z.string() })),
  deleteOrganisationsIdApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'removeVhost',
    })
    .input(z.object({ id: z.string(), appId: z.string(), domain: z.string() })),
  putOrganisationsIdAvatar: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/avatar',
      tags: ['all', 'organisations'],
      description:
        'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
      successDescription: 'setOrgaAvatar\nsetOrgaAvatarFromSource',
    })
    .input(z.object({ id: z.string() })),
  getOrganisationsIdConsumers: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumers',
      tags: ['all', 'organisations'],
      successDescription: 'getConsumers',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(ConsumerSchema)),
  postOrganisationsIdConsumers: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/consumers',
      tags: ['all', 'organisations'],
      successDescription: 'createConsumer',
    })
    .input(
      z.object({
        id: z.string(),
        baseUrl: URLSchema,
        description: z.string().exactOptional(),
        name: z.string(),
        picture: z.string().meta({ description: '' }).exactOptional(),
        rights: z.object({ activated: z.boolean().default(false), right: z.string() }),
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
    .input(z.object({ id: z.string(), key: z.string() }))
    .output(ConsumerSchema),
  putOrganisationsIdConsumersKey: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/consumers/{key}',
      tags: ['all', 'organisations'],
      successDescription: 'PUT the same data as in POST.',
    })
    .input(
      z.object({
        id: z.string(),
        key: z.string(),
        baseUrl: URLSchema,
        description: z.string().exactOptional(),
        name: z.string(),
        picture: z.string().meta({ description: '' }).exactOptional(),
        rights: z.object({ activated: z.boolean().default(false), right: z.string() }),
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
    .input(z.object({ id: z.string(), key: z.string() })),
  getOrganisationsIdConsumersKeySecret: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumers/{key}/secret',
      tags: ['all', 'organisations'],
      successDescription: 'getConsumerSecret',
    })
    .input(z.object({ id: z.string(), key: z.string() }))
    .output(SecretSchema),
  getOrganisationsIdConsumptions: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumptions',
      tags: ['all', 'organisations'],
      successDescription: 'getAmount',
    })
    .input(
      z.object({
        id: z.string(),
        appId: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(CreditsSchema),
  getOrganisationsIdDeployments: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/deployments',
      tags: ['all', 'organisations'],
      successDescription: 'getDeploymentsForAllApps',
    })
    .input(z.object({ id: z.string() }))
    .output(DeploymentSummarySchema),
  getOrganisationsIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/instances',
      tags: ['all', 'organisations'],
      successDescription: 'getInstancesForAllApps',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({})),
  getOrganisationsIdMembers: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/members',
      tags: ['all', 'organisations'],
      successDescription: 'getOrganisationMembers',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(Schema1Schema)),
  postOrganisationsIdMembers: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/members',
      tags: ['all', 'organisations'],
      successDescription: 'addOrganisationMember',
    })
    .input(
      z.object({
        id: z.string(),
        invitationKey: z.string().exactOptional(),
        email: z.string(),
        job: z.string().exactOptional(),
        role: z.string(),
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
      z.object({
        id: z.string(),
        userId: z.string(),
        email: z.string(),
        job: z.string().exactOptional(),
        role: z.string(),
      }),
    ),
  deleteOrganisationsIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/members/{userId}',
      tags: ['all', 'organisations'],
      successDescription: 'removeOrganisationMember',
    })
    .input(z.object({ id: z.string(), userId: z.string() })),
  getOrganisationsIdPaymentInfo: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payment-info',
      tags: ['all', 'organisations'],
      successDescription: 'getPaymentInfo',
    })
    .input(z.object({ id: z.string() })),
  getOrganisationsIdPaymentsBillings: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getInvoices',
    })
    .input(z.object({ id: z.string() })),
  postOrganisationsIdPaymentsBillings: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/payments/billings',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'buyDrops',
    })
    .input(z.object({ id: z.string() })),
  getOrganisationsIdPaymentsBillingsUnpaid: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/unpaid',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ id: z.string() })),
  getOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getInvoice',
    })
    .input(z.object({ id: z.string(), bid: z.string() })),
  putOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'choosePaymentProvider',
    })
    .input(z.object({ id: z.string(), bid: z.string() })),
  deleteOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'deletePurchaseOrder',
    })
    .input(z.object({ id: z.string(), bid: z.string() })),
  getOrganisationsIdPaymentsBillingsBidPdf: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/{bid}.pdf',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getPdfInvoice',
    })
    .input(z.object({ id: z.string(), bid: z.string(), token: z.string().exactOptional() })),
  getOrganisationsIdPaymentsFullpricePrice: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/fullprice/{price}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'priceWithTax',
    })
    .input(z.object({ id: z.string(), price: z.string() })),
  getOrganisationsIdPaymentsMethods: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/methods',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ id: z.string() })),
  postOrganisationsIdPaymentsMethods: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/payments/methods',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ id: z.string(), body: z.string() })),
  getOrganisationsIdPaymentsMethodsDefault: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/methods/default',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ id: z.string() })),
  putOrganisationsIdPaymentsMethodsDefault: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/methods/default',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(
      z.object({
        id: z.string(),
        deviceData: z.string().exactOptional(),
        token: z.string(),
        type: z.enum(['NEW_CARD', 'EXISTING_CARD']),
      }),
    ),
  deleteOrganisationsIdPaymentsMethodsMId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/methods/{mId}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ mId: z.string(), id: z.string() })),
  getOrganisationsIdPaymentsMonthlyinvoice: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/monthlyinvoice',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ id: z.string() })),
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/monthlyinvoice/maxcredit',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ id: z.string() })),
  getOrganisationsIdPaymentsRecurring: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/recurring',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ id: z.string() })),
  deleteOrganisationsIdPaymentsRecurring: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/recurring',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'deleteRecurrentPayment',
    })
    .input(z.object({ id: z.string() })),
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
    .input(
      z.object({ login: z.string().exactOptional(), drop_tokens: z.string().exactOptional() }),
    ),
  getPasswordForgottenKey: oc
    .route({
      method: 'GET',
      path: '/password_forgotten/{key}',
      tags: ['all', 'password_forgotten'],
      successDescription: 'confirmPasswordResetRequest',
    })
    .input(z.object({ key: z.string() })),
  postPasswordForgottenKey: oc
    .route({
      method: 'POST',
      path: '/password_forgotten/{key}',
      tags: ['all', 'password_forgotten'],
      successDescription: 'resetPasswordForgotten',
    })
    .input(
      z.object({
        key: z.string(),
        pass: z.string().exactOptional(),
        pass2: z.string().exactOptional(),
      }),
    ),
  getPaymentsAssetsPayButtonTokenButtonPng: oc
    .route({
      method: 'GET',
      path: '/payments/assets/pay_button/{token}/button.png',
      tags: ['all', 'payments'],
      successDescription: 'Status 200',
    })
    .input(z.object({ token: z.string() })),
  getPaymentsCouponsName: oc
    .route({
      method: 'GET',
      path: '/payments/coupons/{name}',
      tags: ['all', 'payments'],
      successDescription: 'getCoupon',
    })
    .input(z.object({ name: z.string() })),
  getPaymentsProviders: oc
    .route({
      method: 'GET',
      path: '/payments/providers',
      tags: ['all', 'payments'],
      successDescription: 'getAvailablePaymentProviders',
    })
    .output(z.array(PaymentProviderSchema)),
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
    .input(z.object({ bid: z.string() })),
  getProductsAddonproviders: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders',
      tags: ['all', 'products'],
      successDescription: 'getAddonProviders',
    })
    .output(z.array(ProviderSchema)),
  getProductsAddonprovidersProviderId: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders/{provider_id}',
      tags: ['all', 'products'],
      successDescription: 'getAddonProvider',
    })
    .input(z.object({ provider_id: z.string() }))
    .output(ProviderSchema),
  getProductsAddonprovidersProviderIdVersions: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders/{provider_id}/versions',
      tags: ['all', 'products'],
      successDescription: 'Status 200',
    })
    .input(z.object({ provider_id: z.string() })),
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
    .input(z.object({ for: z.string().exactOptional() }))
    .output(z.array(InstanceSchema)),
  getProductsInstancesTypeVersion: oc
    .route({
      method: 'GET',
      path: '/products/instances/{type}-{version}',
      tags: ['all', 'products'],
      successDescription: 'getAvailableInstance',
    })
    .input(
      z.object({
        type: z.string(),
        version: z.string(),
        for: z.string().exactOptional(),
        app: z.string().exactOptional(),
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
      z.object({
        coupon: z.string().exactOptional(),
        orgaId: z.string().exactOptional(),
        currency: z.string().exactOptional(),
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
    .output(z.array(ZoneSchema)),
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
    .output(z.array(AddonSchema)),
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
    .input(z.object({ addonId: z.string() }))
    .output(AddonSchema),
  putSelfAddonsAddonId: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'Update addon informations',
    })
    .input(
      z.object({
        addonId: z.string(),
        name: z.string(),
        payment: PaymentDataSchema,
        plan: z.string(),
        providerId: z.string().meta({ description: '' }),
        region: z.string(),
      }),
    ),
  deleteSelfAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/self/addons/{addonId}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'deprovisionAddon',
    })
    .input(z.object({ addonId: z.string() })),
  getSelfAddonsAddonIdApplications: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/applications',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getApplicationsLinkedToAddon',
    })
    .input(z.object({ addonId: z.string() }))
    .output(z.array(ApplicationSchema)),
  getSelfAddonsAddonIdEnv: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/env',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getAddonEnv',
    })
    .input(z.object({ addonId: z.string() }))
    .output(z.array(ListEnvSchema)),
  putSelfAddonsAddonIdPlan: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}/plan',
      tags: ['all', 'addons', 'self'],
      successDescription: 'Update plan of an add-on.',
    })
    .input(
      z.object({
        addonId: z.string(),
        features: z.array(WannabePlanFeatureSchema),
        name: z.string(),
        price: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        slug: z.string(),
      }),
    ),
  getSelfAddonsAddonIdSso: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/sso',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getSSOData',
    })
    .input(z.object({ addonId: z.string() }))
    .output(SsoSchema),
  getSelfAddonsAddonIdTags: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/tags',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getAddonTags',
    })
    .input(z.object({ addonId: z.string() })),
  putSelfAddonsAddonIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'addAddonTag',
    })
    .input(z.object({ tag: z.string(), addonId: z.string(), body: z.string() })),
  deleteSelfAddonsAddonIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/self/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'deleteAddonTag',
    })
    .input(z.object({ tag: z.string(), addonId: z.string() })),
  getSelfApplications: oc
    .route({
      method: 'GET',
      path: '/self/applications',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplications',
    })
    .output(z.array(ApplicationSchema)),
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
    .input(z.object({ appId: z.string() }))
    .output(ApplicationSchema),
  putSelfApplicationsAppId: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplication',
    })
    .input(
      z.object({
        appId: z.string(),
        archived: z.boolean().default(false).exactOptional(),
        cancelOnPush: z.boolean().default(false).exactOptional(),
        deploy: z.string(),
        description: z.string().exactOptional(),
        enabled: z.boolean().default(false),
        favourite: z.boolean().default(false).exactOptional(),
        homogeneous: z.boolean().default(false).exactOptional(),
        instanceType: z.string().exactOptional(),
        instanceVariant: z.string().exactOptional(),
        instanceVersion: z.string().exactOptional(),
        maxFlavor: z.string().exactOptional(),
        maxInstances: z.int32(),
        minFlavor: z.string().exactOptional(),
        minInstances: z.int32(),
        name: z.string(),
        oauthApp: WannabeOauthAppSchema.exactOptional(),
        oauthAppId: z.string().exactOptional(),
        oauthService: z.string().exactOptional(),
        separateBuild: z.boolean().default(false).exactOptional(),
        shutdownable: z.boolean().default(false).exactOptional(),
        stickySessions: z.boolean().default(false).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        zone: z.string(),
      }),
    ),
  deleteSelfApplicationsAppId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplication',
    })
    .input(z.object({ appId: z.string() })),
  getSelfApplicationsAppIdAddons: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getAddonsLinkedToApplication',
    })
    .input(z.object({ appId: z.string() }))
    .output(z.array(AddonSchema)),
  postSelfApplicationsAppIdAddons: oc
    .route({
      method: 'POST',
      path: '/self/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'linkAddonToApplication',
    })
    .input(z.object({ appId: z.string(), body: z.string() })),
  getSelfApplicationsAppIdAddonsEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/addons/env',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getEnvOfAddonsLinkedToApplication',
    })
    .input(z.object({ appId: z.string() }))
    .output(z.array(EnvSchema)),
  deleteSelfApplicationsAppIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/addons/{addonId}',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'unlinkAddonFromApplication',
    })
    .input(z.object({ appId: z.string(), addonId: z.string() })),
  putSelfApplicationsAppIdBranch: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/branch',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string() })),
  getSelfApplicationsAppIdBranches: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/branches',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string() })),
  putSelfApplicationsAppIdBuildflavor: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/buildflavor',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string() })),
  getSelfApplicationsAppIdDependencies: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependencies',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDependencies',
    })
    .input(z.object({ appId: z.string() }))
    .output(z.array(ApplicationSchema)),
  getSelfApplicationsAppIdDependenciesEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependencies/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Get env variables defined by application dependencies',
    })
    .input(z.object({ appId: z.string() })),
  putSelfApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addApplicationDependency',
    })
    .input(
      z.object({
        dependencyId: z.string(),
        appId: z.string(),
        archived: z.boolean().default(false).exactOptional(),
        cancelOnPush: z.boolean().default(false).exactOptional(),
        deploy: z.string(),
        description: z.string().exactOptional(),
        enabled: z.boolean().default(false),
        favourite: z.boolean().default(false).exactOptional(),
        homogeneous: z.boolean().default(false).exactOptional(),
        instanceType: z.string().exactOptional(),
        instanceVariant: z.string().exactOptional(),
        instanceVersion: z.string().exactOptional(),
        maxFlavor: z.string().exactOptional(),
        maxInstances: z.int32(),
        minFlavor: z.string().exactOptional(),
        minInstances: z.int32(),
        name: z.string(),
        oauthApp: WannabeOauthAppSchema.exactOptional(),
        oauthAppId: z.string().exactOptional(),
        oauthService: z.string().exactOptional(),
        separateBuild: z.boolean().default(false).exactOptional(),
        shutdownable: z.boolean().default(false).exactOptional(),
        stickySessions: z.boolean().default(false).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        zone: z.string(),
      }),
    ),
  deleteSelfApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplicationDependency',
    })
    .input(z.object({ dependencyId: z.string(), appId: z.string() })),
  getSelfApplicationsAppIdDependents: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependents',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDependents',
    })
    .input(z.object({ appId: z.string() }))
    .output(z.array(ApplicationSchema)),
  getSelfApplicationsAppIdDeployments: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/deployments',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDeployments',
    })
    .input(
      z.object({
        appId: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        action: z.string().exactOptional(),
      }),
    )
    .output(z.array(DeploymentSchema)),
  getSelfApplicationsAppIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/deployments/{deploymentId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string(), deploymentId: z.string() })),
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/deployments/{deploymentId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'cancelDeploy',
    })
    .input(z.object({ appId: z.string(), deploymentId: z.string() })),
  getSelfApplicationsAppIdEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnv',
    })
    .input(z.object({ appId: z.string() }))
    .output(z.array(ListEnvSchema)),
  putSelfApplicationsAppIdEnv: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnvironment',
    })
    .input(z.object({ appId: z.string(), name: z.string(), value: z.string() })),
  putSelfApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnv',
    })
    .input(
      z.object({ appId: z.string(), envName: z.string(), name: z.string(), value: z.string() }),
    ),
  deleteSelfApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'removeApplicationEnv',
    })
    .input(z.object({ appId: z.string(), envName: z.string() })),
  getSelfApplicationsAppIdExposedEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string() })),
  putSelfApplicationsAppIdExposedEnv: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ appId: z.string() })),
  getSelfApplicationsAppIdInstances: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationInstances',
    })
    .input(z.object({ appId: z.string() }))
    .output(z.array(InstanceSchema)),
  postSelfApplicationsAppIdInstances: oc
    .route({
      method: 'POST',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'redeployApplication',
    })
    .input(z.object({ appId: z.string(), commit: z.string().exactOptional() })),
  deleteSelfApplicationsAppIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'undeployApplication',
    })
    .input(z.object({ appId: z.string() })),
  getSelfApplicationsAppIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/instances/{instanceId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ instanceId: z.string(), appId: z.string() })),
  getSelfApplicationsAppIdTags: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/tags',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationTags',
    })
    .input(z.object({ appId: z.string() })),
  putSelfApplicationsAppIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addApplicationTag',
    })
    .input(z.object({ appId: z.string(), tag: z.string(), body: z.string() })),
  deleteSelfApplicationsAppIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplicationTag',
    })
    .input(z.object({ appId: z.string(), tag: z.string() })),
  getSelfApplicationsAppIdVhosts: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/vhosts',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getVhosts',
    })
    .input(z.object({ appId: z.string() }))
    .output(z.array(VhostSchema)),
  getSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getFavouriteVhost',
    })
    .input(z.object({ appId: z.string() }))
    .output(VhostSchema),
  putSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'markFavouriteVhost',
    })
    .input(z.object({ appId: z.string(), fqdn: z.string() })),
  deleteSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'unmarkFavouriteVhost',
    })
    .input(z.object({ appId: z.string() })),
  putSelfApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addVhost',
    })
    .input(z.object({ appId: z.string(), domain: z.string(), fqdn: z.string() })),
  deleteSelfApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'removeVhost',
    })
    .input(z.object({ appId: z.string(), domain: z.string() })),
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
    .input(z.object({ cli_token: z.string().exactOptional() })),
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
    .output(z.array(ConsumerSchema)),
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
    .input(z.object({ key: z.string() }))
    .output(ConsumerSchema),
  putSelfConsumersKey: oc
    .route({
      method: 'PUT',
      path: '/self/consumers/{key}',
      tags: ['all', 'self'],
      successDescription: 'PUT same consumer data as in POST.',
    })
    .input(
      z.object({
        key: z.string(),
        baseUrl: URLSchema,
        description: z.string().exactOptional(),
        name: z.string(),
        picture: z.string().meta({ description: '' }).exactOptional(),
        rights: z.object({ activated: z.boolean().default(false), right: z.string() }),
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
    .input(z.object({ key: z.string() })),
  getSelfConsumersKeySecret: oc
    .route({
      method: 'GET',
      path: '/self/consumers/{key}/secret',
      tags: ['all', 'self'],
      successDescription: 'getConsumerSecret',
    })
    .input(z.object({ key: z.string() }))
    .output(SecretSchema),
  getSelfConsumptions: oc
    .route({
      method: 'GET',
      path: '/self/consumptions',
      tags: ['all', 'self'],
      successDescription: 'getConsumptions',
    })
    .input(
      z.object({
        appId: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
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
    .input(z.object({ email: z.string(), body: z.string() })),
  deleteSelfEmailsEmail: oc
    .route({
      method: 'DELETE',
      path: '/self/emails/{email}',
      tags: ['all', 'self'],
      successDescription: 'removeEmailAddress',
    })
    .input(z.object({ email: z.string() })),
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
    .output(z.array(InstanceSchema)),
  getSelfKeys: oc
    .route({
      method: 'GET',
      path: '/self/keys',
      tags: ['all', 'self'],
      successDescription: 'getSshKeys',
    })
    .output(z.array(KeySchema)),
  putSelfKeysKey: oc
    .route({
      method: 'PUT',
      path: '/self/keys/{key}',
      tags: ['all', 'self'],
      successDescription: 'addSshKey',
    })
    .input(z.object({ key: z.string(), body: z.string() })),
  deleteSelfKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/self/keys/{key}',
      tags: ['all', 'self'],
      successDescription: 'removeSshKey',
    })
    .input(z.object({ key: z.string() })),
  postSelfMfaKind: oc
    .route({
      method: 'POST',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ kind: z.string() })),
  putSelfMfaKind: oc
    .route({
      method: 'PUT',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ kind: z.string() })),
  deleteSelfMfaKind: oc
    .route({
      method: 'DELETE',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ kind: z.string() })),
  getSelfMfaKindBackupcodes: oc
    .route({
      method: 'GET',
      path: '/self/mfa/{kind}/backupcodes',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ kind: z.string() })),
  postSelfMfaKindConfirmation: oc
    .route({
      method: 'POST',
      path: '/self/mfa/{kind}/confirmation',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(z.object({ kind: z.string() })),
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
    .input(z.object({ bid: z.string() })),
  putSelfPaymentsBillingsBid: oc
    .route({
      method: 'PUT',
      path: '/self/payments/billings/{bid}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'choosePaymentProvider',
    })
    .input(z.object({ bid: z.string() })),
  deleteSelfPaymentsBillingsBid: oc
    .route({
      method: 'DELETE',
      path: '/self/payments/billings/{bid}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'deletePurchaseOrder',
    })
    .input(z.object({ bid: z.string() })),
  getSelfPaymentsBillingsBidPdf: oc
    .route({
      method: 'GET',
      path: '/self/payments/billings/{bid}.pdf',
      tags: ['all', 'payments', 'self'],
      successDescription: 'getPdfInvoice',
    })
    .input(z.object({ bid: z.string(), token: z.string().exactOptional() })),
  getSelfPaymentsFullpricePrice: oc
    .route({
      method: 'GET',
      path: '/self/payments/fullprice/{price}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'priceWithTax',
    })
    .input(z.object({ price: z.string() })),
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
    .input(z.object({ mId: z.string() })),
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
    .output(z.array(TokenSchema)),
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
    .input(z.object({ token: z.string() })),
  getSelfValidateEmail: oc
    .route({
      method: 'GET',
      path: '/self/validate_email',
      tags: ['all', 'self'],
      successDescription: 'validateEmail',
    })
    .input(z.object({ validationKey: z.string().exactOptional() })),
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
      z.object({
        invitationKey: z.string().exactOptional(),
        addonBetaInvitationKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        pass: z.string().exactOptional(),
        url_next: z.string().exactOptional(),
        terms: z.string().exactOptional(),
        address: z.string().exactOptional(),
        city: z.string().exactOptional(),
        country: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        name: z.string().exactOptional(),
        password: z.string(),
        phone: z.string().exactOptional(),
        zipcode: z.string().exactOptional(),
      }),
    ),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['all', 'users'],
      successDescription: 'getUser',
    })
    .input(z.object({ id: z.string() }))
    .output(UserSchema),
  getUsersIdApplications: oc
    .route({
      method: 'GET',
      path: '/users/{id}/applications',
      tags: ['all', 'applications', 'users'],
      successDescription: 'getApplications',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(ApplicationSchema)),
  getUsersUserIdGitInfo: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/git-info',
      tags: ['all', 'users'],
      successDescription: 'getGitInfo',
    })
    .input(z.object({ userId: z.string() })),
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
    .input(z.object({ matomoId: z.string() })),
  getV3LogsAppId: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}',
      tags: ['all', 'logs'],
      description: 'Fetch the logs for a given application',
    })
    .input(z.object({ appId: z.string() })),
  getV3LogsAppIdDrains: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
    })
    .input(z.object({ appId: z.string() })),
  postV3LogsAppIdDrains: oc
    .route({
      method: 'POST',
      path: '/v3/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      successStatus: 201,
    })
    .input(z.object({ appId: z.string() })),
  getV3LogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
    })
    .input(z.object({ appId: z.string() })),
  deleteV3LogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'DELETE',
      path: '/v3/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      successStatus: 204,
    })
    .input(z.object({ appId: z.string() })),
  getV3LogsAppIdLogsChunked: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/logs-chunked',
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
    })
    .input(z.object({ appId: z.string() })),
  getV3LogsAppIdLogsSocket: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/logs-socket',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
    })
    .input(z.object({ appId: z.string() })),
  getV4AddonProvidersAddonMatomoAddonsMatomoId: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/addon-matomo/addons/{matomoId}',
      tags: ['all', 'addons'],
      summary: 'Get Matomo addon',
    })
    .input(z.object({ matomoId: z.string() })),
  getV4AddonProvidersAddonMatomoTokenValidate: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/addon-matomo/token/validate',
      tags: ['all'],
      summary: 'Validate a keycloak token',
    })
    .input(z.object({ keycloakToken: z.string().exactOptional() })),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderId: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}',
      tags: ['all', 'addons'],
      summary: 'Get Addon provider configuration',
      successDescription: 'requested config provider object',
    })
    .input(z.object({ configurationProviderId: z.string() }))
    .output(AddonConfigProviderViewSchema),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
      tags: ['all', 'addons'],
      summary: "Get provider's addon environment",
      successDescription: 'config provider environment variables',
    })
    .input(z.object({ configurationProviderId: z.string() }))
    .output(z.array(EnvVarSchema)),
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: oc
    .route({
      method: 'PUT',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
      tags: ['all', 'addons'],
      summary: "Update provider's addon environment",
      successDescription: 'updated config providers environment variables',
    })
    .input(z.object({ configurationProviderId: z.string() }))
    .output(z.array(EnvVarSchema)),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List Network Groups',
      description: 'Lists Network Groups from an owner.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string() }))
    .output(z.array(NetworkGroupSchema)),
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
    .input(z.object({ ownerId: z.string() }))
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
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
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
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() })),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers: oc
    .route({
      method: 'POST',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Add external peer',
      description: 'Adds an external peer to a Network Group.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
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
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() })),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List members',
      description: 'Lists members in a Network Group.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
    .output(z.array(Schema1Schema)),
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
      z.object({
        ownerId: z.string(),
        networkGroupId: z.string(),
        email: z.string(),
        job: z.string().exactOptional(),
        role: z.string(),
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
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }))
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
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() })),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List peers',
      description: 'Lists peers in a Network Group.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
    .output(z.array(PeerSchema)),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Get peer',
      description: 'Gets details of a Network Group peer.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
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
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() })),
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
      .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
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
      .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() })),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/stream',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Network Group SSE',
      description: 'Retrieves the current Network Group details as a Server Sent Event.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() })),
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
    .input(z.object({ addonId: z.string() })),
  getVendorApps: oc
    .route({
      method: 'GET',
      path: '/vendor/apps',
      tags: ['all', 'vendor'],
      successDescription: 'listApps',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ApplicationSchema)),
  getVendorAppsAddonId: oc
    .route({
      method: 'GET',
      path: '/vendor/apps/{addonId}',
      tags: ['all', 'vendor'],
      successDescription: 'getApplicationInfo',
    })
    .input(z.object({ addonId: z.string() })),
  putVendorAppsAddonId: oc
    .route({
      method: 'PUT',
      path: '/vendor/apps/{addonId}',
      tags: ['all', 'vendor'],
      successDescription: 'editApplicationConfiguration',
    })
    .input(z.object({ addonId: z.string() })),
  postVendorAppsAddonIdConsumptions: oc
    .route({
      method: 'POST',
      path: '/vendor/apps/{addonId}/consumptions',
      tags: ['all', 'vendor'],
      successDescription: 'Status 200',
    })
    .input(z.object({ addonId: z.string(), cost: z.number() })),
  putVendorAppsAddonIdMigrationCallback: oc
    .route({
      method: 'PUT',
      path: '/vendor/apps/{addonId}/migration_callback',
      tags: ['all', 'vendor'],
      successDescription: 'Status 200',
    })
    .input(
      z.object({
        addonId: z.string(),
        plan_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
      }),
    ),
}
