import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ appId: type('string'), 'token?': type('string') })),
  putApplicationAppIdEnvironment: oc
    .route({
      method: 'PUT',
      path: '/application/{appId}/environment',
      tags: ['all'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), 'token?': type('string') })),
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
    .output(type(ApplicationSchema).array()),
  getGithubCallback: oc
    .route({
      method: 'GET',
      path: '/github/callback',
      tags: ['all', 'github'],
      successDescription: 'githubCallback',
    })
    .input(
      type({
        'code?': type('string'),
        'state?': type('string'),
        'error?': type('string'),
        'error_description?': type('string'),
        'error_uri?': type('string'),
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
    .output(type(KeySchema).array()),
  getGithubLink: oc
    .route({
      method: 'GET',
      path: '/github/link',
      tags: ['all', 'github'],
      successDescription: 'linkGithub',
    })
    .input(type({ 'transactionId?': type('string'), 'redirectUrl?': type('string') })),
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
    .input(type({ 'redirectUrl?': type('string'), 'fromAuthorize?': type('string') })),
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
    .input(type({ 'redirectUrl?': type('string'), 'fromAuthorize?': type('string') })),
  postGithubSignup: oc
    .route({
      method: 'POST',
      path: '/github/signup',
      tags: ['all', 'github'],
      successDescription: 'finsihGithubSignup',
    })
    .input(
      type({
        'transactionId?': type('string'),
        'name?': type('string'),
        'otherId?': type('string'),
        'otherEmail?': type('string'),
        'password?': type('string'),
        'autoLink?': type('string'),
        'terms?': type('string'),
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
    .input(type({ appId: type('string') })),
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
    .input(type({ drainId: type('string') })),
  getLogsLogsChunkedAppId: oc
    .route({
      method: 'GET',
      path: '/logs/logs-chunked/{appId}',
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
    })
    .input(
      type({
        appId: type('string'),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        appId: type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter?': type('string'),
        'deployment_id?': type('string'),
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
      type({
        appId: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'order?': type("'asc' | 'desc'"),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter?': type('string'),
        'deployment_id?': type('string'),
      }),
    ),
  getLogsAppIdDrains: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
    })
    .input(type({ appId: type('string') })),
  postLogsAppIdDrains: oc
    .route({
      method: 'POST',
      path: '/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      successStatus: 201,
    })
    .input(type({ appId: type('string') })),
  getLogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
    })
    .input(type({ appId: type('string') })),
  deleteLogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'DELETE',
      path: '/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      successStatus: 204,
    })
    .input(type({ appId: type('string') })),
  getLogsAppIdSse: oc
    .route({
      method: 'GET',
      path: '/logs/{appId}/sse',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
    })
    .input(type({ appId: type('string') })),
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
    .input(type({ ownerId: type('string') })),
  postNotificationsEmailhooksOwnerId: oc
    .route({
      method: 'POST',
      path: '/notifications/emailhooks/{ownerId}',
      tags: ['all'],
      description: 'create a hook for e-mail notifications',
      successStatus: 201,
    })
    .input(type({ ownerId: type('string') })),
  putNotificationsEmailhooksOwnerIdId: oc
    .route({
      method: 'PUT',
      path: '/notifications/emailhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'edit an e-mail hook',
    })
    .input(type({ ownerId: type('string') })),
  deleteNotificationsEmailhooksOwnerIdId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/emailhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'delete an e-mail hook',
      successStatus: 204,
    })
    .input(type({ ownerId: type('string') })),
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
    .input(type({ ownerId: type('string') })),
  postNotificationsWebhooksOwnerId: oc
    .route({
      method: 'POST',
      path: '/notifications/webhooks/{ownerId}',
      tags: ['all'],
      description: 'create a hook for notifications',
      successStatus: 201,
    })
    .input(type({ ownerId: type('string') })),
  putNotificationsWebhooksOwnerIdId: oc
    .route({
      method: 'PUT',
      path: '/notifications/webhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'edit a hook',
    })
    .input(type({ ownerId: type('string') })),
  deleteNotificationsWebhooksOwnerIdId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/webhooks/{ownerId}/:id',
      tags: ['all'],
      description: 'delete a hook',
      successStatus: 204,
    })
    .input(type({ ownerId: type('string') })),
  postOauthAccessToken: oc
    .route({
      method: 'POST',
      path: '/oauth/access_token',
      tags: ['all', 'oauth'],
      successDescription: 'postAccessTokenRequest',
    })
    .input(
      type({
        'oauth_consumer_key?': type('string'),
        'oauth_token?': type('string'),
        'oauth_signature_method?': type('string'),
        'oauth_signature?': type('string'),
        'oauth_timestamp?': type('string'),
        'oauth_nonce?': type('string'),
        'oauth_version?': type('string'),
        'oauth_verifier?': type('string'),
        'oauth_callback?': type('string'),
        'oauth_token_secret?': type('string'),
        'oauth_callback_confirmed?': type('string'),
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
      type({
        'oauth_consumer_key?': type('string'),
        'oauth_token?': type('string'),
        'oauth_signature_method?': type('string'),
        'oauth_signature?': type('string'),
        'oauth_timestamp?': type('string'),
        'oauth_nonce?': type('string'),
        'oauth_version?': type('string'),
        'oauth_verifier?': type('string'),
        'oauth_callback?': type('string'),
        'oauth_token_secret?': type('string'),
        'oauth_callback_confirmed?': type('string'),
      }),
    ),
  getOauthAuthorize: oc
    .route({
      method: 'GET',
      path: '/oauth/authorize',
      tags: ['all', 'oauth'],
      successDescription: 'authorizeForm',
    })
    .input(type({ 'oauth_token?': type('string') })),
  postOauthAuthorize: oc
    .route({
      method: 'POST',
      path: '/oauth/authorize',
      tags: ['all', 'oauth'],
      successDescription: 'authorizeToken',
    })
    .input(
      type({
        'almighty?': type('string'),
        'access_organisations?': type('string'),
        'manage_organisations?': type('string'),
        'manage_organisations_services?': type('string'),
        'manage_organisations_applications?': type('string'),
        'manage_organisations_members?': type('string'),
        'access_organisations_bills?': type('string'),
        'access_organisations_credit_count?': type('string'),
        'access_organisations_consumption_statistics?': type('string'),
        'access_personal_information?': type('string'),
        'manage_personal_information?': type('string'),
        'manage_ssh_keys?': type('string'),
        'manage_services?': type('string'),
        'manage_applications?': type('string'),
        'access_bills?': type('string'),
        'access_credit_count?': type('string'),
        'access_consumption_statistics?': type('string'),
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
      type({
        'oauth_consumer_key?': type('string'),
        'oauth_token?': type('string'),
        'oauth_signature_method?': type('string'),
        'oauth_signature?': type('string'),
        'oauth_timestamp?': type('string'),
        'oauth_nonce?': type('string'),
        'oauth_version?': type('string'),
        'oauth_verifier?': type('string'),
        'oauth_callback?': type('string'),
        'oauth_token_secret?': type('string'),
        'oauth_callback_confirmed?': type('string'),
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
      type({
        'oauth_consumer_key?': type('string'),
        'oauth_token?': type('string'),
        'oauth_signature_method?': type('string'),
        'oauth_signature?': type('string'),
        'oauth_timestamp?': type('string'),
        'oauth_nonce?': type('string'),
        'oauth_version?': type('string'),
        'oauth_verifier?': type('string'),
        'oauth_callback?': type('string'),
        'oauth_token_secret?': type('string'),
        'oauth_callback_confirmed?': type('string'),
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
    .input(type({ type: type('string') })),
  getOrganisations: oc
    .route({
      method: 'GET',
      path: '/organisations',
      tags: ['all', 'organisations'],
      successDescription: 'getUserOrganisations',
    })
    .input(type({ 'user?': type('string') }))
    .output(type(OrganisationSchema).array()),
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
    .input(type({ id: type('string') }))
    .output(OrganisationSchema),
  putOrganisationsId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}',
      tags: ['all', 'organisations'],
      successDescription: 'editOrganisation',
    })
    .input(
      type({
        id: type('string'),
        'VAT?': type('string'),
        'address?': type('string').describe('The address of the organisation.'),
        'city?': type('string').describe('The city of the organisation.'),
        'company?': type('string').describe("The company's name of the organisation."),
        'country?': type('string').describe('The country of the organisation.'),
        description: type('string').describe('The description of the organisation.'),
        name: type('string').describe('The name of the organisation.'),
        'zipcode?': type('string').describe("The zipcode of the city's organisation."),
      }),
    ),
  deleteOrganisationsId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteOrganisation',
    })
    .input(type({ id: type('string') })),
  getOrganisationsIdAddonproviders: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders',
      tags: ['all', 'organisations'],
      successDescription: 'Get all informations about all providers.',
    })
    .input(type({ id: type('string') }))
    .output(type(ProviderSchema).array()),
  postOrganisationsIdAddonproviders: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders',
      tags: ['all', 'organisations'],
      successDescription: 'createProvider',
    })
    .input(type({ id: type('string'), api: WannabeAddonProviderAPISchema, name: type('string') })),
  getOrganisationsIdAddonprovidersProviderId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}',
      tags: ['all', 'organisations'],
      successDescription: 'Get all informations about given provider.',
    })
    .input(type({ id: type('string'), providerId: type('string') }))
    .output(ProviderSchema),
  putOrganisationsIdAddonprovidersProviderId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}',
      tags: ['all', 'organisations'],
      successDescription: 'updateProviderInfos',
    })
    .input(
      type({
        id: type('string'),
        providerId: type('string'),
        api: WannabeAddonProviderAPISchema,
        name: type('string'),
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
    .input(type({ id: type('string'), providerId: type('string') })),
  getOrganisationsIdAddonprovidersProviderIdFeatures: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/features',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderFeatures',
    })
    .input(type({ id: type('string'), providerId: type('string') }))
    .output(type(FeatureSchema).array()),
  postOrganisationsIdAddonprovidersProviderIdFeatures: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/features',
      tags: ['all', 'organisations'],
      successDescription: 'addProviderFeature',
    })
    .input(
      type({
        id: type('string'),
        providerId: type('string'),
        name: type('string'),
        type: type('string').describe('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE'),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}/features/{featureId}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteProviderFeature',
    })
    .input(type({ id: type('string'), featureId: type('string'), providerId: type('string') })),
  getOrganisationsIdAddonprovidersProviderIdPlans: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/plans',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderPlans',
    })
    .input(type({ id: type('string'), providerId: type('string') }))
    .output(type(PlanSchema).array()),
  postOrganisationsIdAddonprovidersProviderIdPlans: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/plans',
      tags: ['all', 'organisations'],
      successDescription: 'addProviderPlan',
    })
    .input(
      type({
        id: type('string'),
        providerId: type('string'),
        features: type(WannabePlanFeatureSchema).array(),
        name: type('string'),
        price: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        slug: type('string'),
      }),
    ),
  getOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderPlan',
    })
    .input(type({ id: type('string'), providerId: type('string'), planId: type('string') }))
    .output(PlanSchema),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'editProviderPlan',
    })
    .input(
      type({
        id: type('string'),
        providerId: type('string'),
        planId: type('string'),
        features: type(WannabePlanFeatureSchema).array(),
        name: type('string'),
        price: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        slug: type('string'),
      }),
    ),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
      tags: ['all', 'organisations'],
      successDescription: 'deleteProviderPlan',
    })
    .input(type({ id: type('string'), providerId: type('string'), planId: type('string') })),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
      tags: ['all', 'organisations'],
      successDescription: 'editProviderPlanFeature',
    })
    .input(
      type({
        id: type('string'),
        featureName: type('string'),
        providerId: type('string'),
        planId: type('string'),
        name: type('string'),
        type: type('string'),
        value: type('string'),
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
      type({
        id: type('string'),
        featureName: type('string'),
        providerId: type('string'),
        planId: type('string'),
      }),
    ),
  getOrganisationsIdAddonprovidersProviderIdSso: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/sso',
      tags: ['all', 'organisations'],
      successDescription: 'getSSOData',
    })
    .input(type({ providerId: type('string'), id: type('string') }))
    .output(AddonProviderSsoSchema),
  getOrganisationsIdAddonprovidersProviderIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addonproviders/{providerId}/tags',
      tags: ['all', 'organisations'],
      successDescription: 'getProviderTags',
    })
    .input(type({ id: type('string'), providerId: type('string') })),
  postOrganisationsIdAddonprovidersProviderIdTesters: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addonproviders/{providerId}/testers',
      tags: ['all', 'organisations'],
      successDescription: 'addBetaTester',
    })
    .input(type({ id: type('string'), providerId: type('string') })),
  getOrganisationsIdAddons: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddons',
    })
    .input(type({ id: type('string') }))
    .output(type(AddonSchema).array()),
  postOrganisationsIdAddons: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addons',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'provisionAddon',
    })
    .input(
      type({
        id: type('string'),
        name: type('string'),
        payment: PaymentDataSchema,
        plan: type('string'),
        providerId: type('string').describe(''),
        region: type('string'),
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
      type({
        id: type('string'),
        name: type('string'),
        payment: PaymentDataSchema,
        plan: type('string'),
        providerId: type('string').describe(''),
        region: type('string'),
      }),
    ),
  getOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddon',
    })
    .input(type({ id: type('string'), addonId: type('string') }))
    .output(AddonSchema),
  putOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'Update addon information',
    })
    .input(
      type({
        id: type('string'),
        addonId: type('string'),
        name: type('string'),
        payment: PaymentDataSchema,
        plan: type('string'),
        providerId: type('string').describe(''),
        region: type('string'),
      }),
    ),
  deleteOrganisationsIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addons/{addonId}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'deprovisionAddon',
    })
    .input(type({ id: type('string'), addonId: type('string') })),
  getOrganisationsIdAddonsAddonIdApplications: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/applications',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getApplicationsLinkedToAddon',
    })
    .input(type({ id: type('string'), addonId: type('string') }))
    .output(type(ApplicationSchema).array()),
  getOrganisationsIdAddonsAddonIdEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/env',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddonEnv',
    })
    .input(type({ id: type('string'), addonId: type('string') }))
    .output(type(ListEnvSchema).array()),
  getOrganisationsIdAddonsAddonIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/instances',
      tags: ['all', 'addons', 'organisations'],
      summary: 'List instances for this add-on.',
      successDescription: 'The instance list',
    })
    .input(
      type({
        id: type('string'),
        addonId: type('string'),
        'deploymentId?': type('string'),
        'withDeleted?': type('string'),
      }),
    )
    .output(type(SupernovaInstanceViewSchema).array().describe('List of instances.')),
  getOrganisationsIdAddonsAddonIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a specific instance for {addonId}',
      successDescription: 'An instance',
    })
    .input(type({ instanceId: type('string'), id: type('string'), addonId: type('string') }))
    .output(SupernovaInstanceViewSchema),
  getOrganisationsIdAddonsAddonIdMigrations: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/migrations',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get past migrations from add-on.',
      successDescription: 'List of migrations',
    })
    .input(type({ id: type('string'), addonId: type('string') }))
    .output(type(AddonMigrationSchema).array()),
  postOrganisationsIdAddonsAddonIdMigrations: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/addons/{addonId}/migrations',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Start a new add-on migration',
      successDescription: 'Migration has started.',
    })
    .input(
      type({
        id: type('string'),
        addonId: type('string'),
        'planId?': type('string').describe(
          'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
        ),
        'region?': type('string').describe('New region. E.g. "EU", "US", "Par2"'),
      }),
    )
    .output(type({}).describe('The output of the POST to the add-on API.')),
  getOrganisationsIdAddonsAddonIdMigrationsMigrationId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a given migration',
      successDescription: 'The migration object',
    })
    .input(type({ migrationId: type('string'), id: type('string'), addonId: type('string') }))
    .output(AddonMigrationSchema),
  getOrganisationsIdAddonsAddonIdSso: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/sso',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getSSOData',
    })
    .input(type({ id: type('string'), addonId: type('string') }))
    .output(SsoSchema),
  getOrganisationsIdAddonsAddonIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/addons/{addonId}/tags',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'getAddonTags',
    })
    .input(type({ id: type('string'), addonId: type('string') })),
  putOrganisationsIdAddonsAddonIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'addAddonTag',
    })
    .input(
      type({
        id: type('string'),
        tag: type('string'),
        addonId: type('string'),
        body: type('string'),
      }),
    ),
  deleteOrganisationsIdAddonsAddonIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'organisations'],
      successDescription: 'deleteAddonTag',
    })
    .input(type({ id: type('string'), tag: type('string'), addonId: type('string') })),
  getOrganisationsIdApplications: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getAllApplications',
    })
    .input(type({ id: type('string') }))
    .output(type(ApplicationSchema).array()),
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
      type({
        id: type('string'),
        'archived?': type('boolean'),
        'cancelOnPush?': type('boolean'),
        deploy: type('string'),
        'description?': type('string'),
        enabled: type('boolean'),
        'favourite?': type('boolean'),
        'homogeneous?': type('boolean'),
        'instanceType?': type('string'),
        'instanceVariant?': type('string'),
        'instanceVersion?': type('string'),
        'maxFlavor?': type('string'),
        maxInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minFlavor?': type('string'),
        minInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        name: type('string'),
        'oauthApp?': WannabeOauthAppSchema,
        'oauthAppId?': type('string'),
        'oauthService?': type('string'),
        'separateBuild?': type('boolean'),
        'shutdownable?': type('boolean'),
        'stickySessions?': type('boolean'),
        'tags?': type('string[]'),
        zone: type('string'),
      }),
    ),
  getOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplication',
    })
    .input(type({ id: type('string'), appId: type('string') }))
    .output(ApplicationSchema),
  putOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplication',
    })
    .input(
      type({
        id: type('string'),
        appId: type('string'),
        'archived?': type('boolean'),
        'cancelOnPush?': type('boolean'),
        deploy: type('string'),
        'description?': type('string'),
        enabled: type('boolean'),
        'favourite?': type('boolean'),
        'homogeneous?': type('boolean'),
        'instanceType?': type('string'),
        'instanceVariant?': type('string'),
        'instanceVersion?': type('string'),
        'maxFlavor?': type('string'),
        maxInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minFlavor?': type('string'),
        minInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        name: type('string'),
        'oauthApp?': WannabeOauthAppSchema,
        'oauthAppId?': type('string'),
        'oauthService?': type('string'),
        'separateBuild?': type('boolean'),
        'shutdownable?': type('boolean'),
        'stickySessions?': type('boolean'),
        'tags?': type('string[]'),
        zone: type('string'),
      }),
    ),
  deleteOrganisationsIdApplicationsAppId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplication',
    })
    .input(type({ id: type('string'), appId: type('string') })),
  getOrganisationsIdApplicationsAppIdAddons: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getAddonsLinkedToApplication',
    })
    .input(type({ id: type('string'), appId: type('string') }))
    .output(type(AddonSchema).array()),
  postOrganisationsIdApplicationsAppIdAddons: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'linkAddonToApplication',
    })
    .input(type({ id: type('string'), appId: type('string'), body: type('string') })),
  getOrganisationsIdApplicationsAppIdAddonsEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/addons/env',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'getEnvOfAddonsLinkedToApplication',
    })
    .input(type({ id: type('string'), appId: type('string') }))
    .output(type(EnvSchema).array()),
  deleteOrganisationsIdApplicationsAppIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/addons/{addonId}',
      tags: ['all', 'addons', 'applications', 'organisations'],
      successDescription: 'unlinkAddonFromApplication',
    })
    .input(type({ id: type('string'), appId: type('string'), addonId: type('string') })),
  putOrganisationsIdApplicationsAppIdBranch: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/branch',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), id: type('string') })),
  getOrganisationsIdApplicationsAppIdBranches: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/branches',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), id: type('string') })),
  putOrganisationsIdApplicationsAppIdBuildflavor: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/buildflavor',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), id: type('string') })),
  getOrganisationsIdApplicationsAppIdDependencies: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependencies',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDependencies',
    })
    .input(type({ appId: type('string'), id: type('string') }))
    .output(type(ApplicationSchema).array()),
  getOrganisationsIdApplicationsAppIdDependenciesEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependencies/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Get env variables defined by application dependencies',
    })
    .input(type({ appId: type('string'), id: type('string') })),
  putOrganisationsIdApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addApplicationDependency',
    })
    .input(
      type({
        dependencyId: type('string'),
        appId: type('string'),
        id: type('string'),
        body: type('string'),
      }),
    ),
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplicationDependency',
    })
    .input(type({ dependencyId: type('string'), appId: type('string'), id: type('string') })),
  getOrganisationsIdApplicationsAppIdDependents: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/dependents',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDependents',
    })
    .input(type({ appId: type('string'), id: type('string') }))
    .output(type(ApplicationSchema).array()),
  getOrganisationsIdApplicationsAppIdDeployments: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/deployments',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDeploymentsForOrga',
    })
    .input(
      type({
        id: type('string'),
        appId: type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
        'action?': type('string'),
      }),
    )
    .output(type(DeploymentSchema).array()),
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), deploymentId: type('string'), id: type('string') })),
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationDeploymentsForOrga',
    })
    .input(type({ id: type('string'), appId: type('string'), deploymentId: type('string') })),
  getOrganisationsIdApplicationsAppIdEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationEnv',
    })
    .input(type({ id: type('string'), appId: type('string') }))
    .output(type(ListEnvSchema).array()),
  putOrganisationsIdApplicationsAppIdEnv: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplicationEnvironment',
    })
    .input(
      type({
        id: type('string'),
        appId: type('string'),
        name: type('string'),
        value: type('string'),
      }),
    ),
  putOrganisationsIdApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'editApplicationEnv',
    })
    .input(
      type({
        id: type('string'),
        appId: type('string'),
        envName: type('string'),
        name: type('string'),
        value: type('string'),
      }),
    ),
  deleteOrganisationsIdApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'removeApplicationEnv',
    })
    .input(type({ id: type('string'), appId: type('string'), envName: type('string') })),
  getOrganisationsIdApplicationsAppIdExposedEnv: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), id: type('string') })),
  putOrganisationsIdApplicationsAppIdExposedEnv: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), id: type('string') })),
  getOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationInstances',
    })
    .input(type({ id: type('string'), appId: type('string') }))
    .output(type(AppInstanceSchema).array()),
  postOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'redeployApplication',
    })
    .input(type({ id: type('string'), appId: type('string'), 'commit?': type('string') })),
  deleteOrganisationsIdApplicationsAppIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/instances',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'undeployApplication',
    })
    .input(type({ id: type('string'), appId: type('string') })),
  getOrganisationsIdApplicationsAppIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/instances/{instanceId}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'Status 200',
    })
    .input(type({ instanceId: type('string'), appId: type('string'), id: type('string') })),
  getOrganisationsIdApplicationsAppIdTags: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/tags',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getApplicationTags',
    })
    .input(type({ id: type('string'), appId: type('string') })),
  putOrganisationsIdApplicationsAppIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addApplicationTag',
    })
    .input(
      type({
        id: type('string'),
        appId: type('string'),
        tag: type('string'),
        body: type('string'),
      }),
    ),
  deleteOrganisationsIdApplicationsAppIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'deleteApplicationTag',
    })
    .input(type({ id: type('string'), appId: type('string'), tag: type('string') })),
  getOrganisationsIdApplicationsAppIdVhosts: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/vhosts',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getVhosts',
    })
    .input(type({ id: type('string'), appId: type('string') }))
    .output(type(VhostSchema).array()),
  getOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'getFavouriteVhost',
    })
    .input(type({ id: type('string'), appId: type('string') }))
    .output(VhostSchema),
  putOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'markFavouriteVhost',
    })
    .input(type({ id: type('string'), appId: type('string'), fqdn: type('string') })),
  deleteOrganisationsIdApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'unmarkFavouriteVhost',
    })
    .input(type({ id: type('string'), appId: type('string') })),
  putOrganisationsIdApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'addVhost',
    })
    .input(
      type({
        id: type('string'),
        appId: type('string'),
        domain: type('string'),
        fqdn: type('string'),
      }),
    ),
  deleteOrganisationsIdApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'organisations'],
      successDescription: 'removeVhost',
    })
    .input(type({ id: type('string'), appId: type('string'), domain: type('string') })),
  putOrganisationsIdAvatar: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/avatar',
      tags: ['all', 'organisations'],
      description:
        'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
      successDescription: 'setOrgaAvatar\nsetOrgaAvatarFromSource',
    })
    .input(type({ id: type('string') })),
  getOrganisationsIdConsumers: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumers',
      tags: ['all', 'organisations'],
      successDescription: 'getConsumers',
    })
    .input(type({ id: type('string') }))
    .output(type(ConsumerSchema).array()),
  postOrganisationsIdConsumers: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/consumers',
      tags: ['all', 'organisations'],
      successDescription: 'createConsumer',
    })
    .input(
      type({
        id: type('string'),
        baseUrl: URLSchema,
        'description?': type('string'),
        name: type('string'),
        'picture?': type('string').describe(''),
        rights: type({ activated: 'boolean', right: 'string' }),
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
    .input(type({ id: type('string'), key: type('string') }))
    .output(ConsumerSchema),
  putOrganisationsIdConsumersKey: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/consumers/{key}',
      tags: ['all', 'organisations'],
      successDescription: 'PUT the same data as in POST.',
    })
    .input(
      type({
        id: type('string'),
        key: type('string'),
        baseUrl: URLSchema,
        'description?': type('string'),
        name: type('string'),
        'picture?': type('string').describe(''),
        rights: type({ activated: 'boolean', right: 'string' }),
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
    .input(type({ id: type('string'), key: type('string') })),
  getOrganisationsIdConsumersKeySecret: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumers/{key}/secret',
      tags: ['all', 'organisations'],
      successDescription: 'getConsumerSecret',
    })
    .input(type({ id: type('string'), key: type('string') }))
    .output(SecretSchema),
  getOrganisationsIdConsumptions: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/consumptions',
      tags: ['all', 'organisations'],
      successDescription: 'getAmount',
    })
    .input(
      type({
        id: type('string'),
        'appId?': type('string'),
        'from?': type('string'),
        'to?': type('string'),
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
    .input(type({ id: type('string') }))
    .output(CreditsSchema),
  getOrganisationsIdDeployments: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/deployments',
      tags: ['all', 'organisations'],
      successDescription: 'getDeploymentsForAllApps',
    })
    .input(type({ id: type('string') }))
    .output(DeploymentSummarySchema),
  getOrganisationsIdInstances: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/instances',
      tags: ['all', 'organisations'],
      successDescription: 'getInstancesForAllApps',
    })
    .input(type({ id: type('string') }))
    .output(type({})),
  getOrganisationsIdMembers: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/members',
      tags: ['all', 'organisations'],
      successDescription: 'getOrganisationMembers',
    })
    .input(type({ id: type('string') }))
    .output(type(Schema1Schema).array()),
  postOrganisationsIdMembers: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/members',
      tags: ['all', 'organisations'],
      successDescription: 'addOrganisationMember',
    })
    .input(
      type({
        id: type('string'),
        'invitationKey?': type('string'),
        email: type('string'),
        'job?': type('string'),
        role: type('string'),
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
      type({
        id: type('string'),
        userId: type('string'),
        email: type('string'),
        'job?': type('string'),
        role: type('string'),
      }),
    ),
  deleteOrganisationsIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/members/{userId}',
      tags: ['all', 'organisations'],
      successDescription: 'removeOrganisationMember',
    })
    .input(type({ id: type('string'), userId: type('string') })),
  getOrganisationsIdPaymentInfo: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payment-info',
      tags: ['all', 'organisations'],
      successDescription: 'getPaymentInfo',
    })
    .input(type({ id: type('string') })),
  getOrganisationsIdPaymentsBillings: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getInvoices',
    })
    .input(type({ id: type('string') })),
  postOrganisationsIdPaymentsBillings: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/payments/billings',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'buyDrops',
    })
    .input(type({ id: type('string') })),
  getOrganisationsIdPaymentsBillingsUnpaid: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/unpaid',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ id: type('string') })),
  getOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getInvoice',
    })
    .input(type({ id: type('string'), bid: type('string') })),
  putOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'choosePaymentProvider',
    })
    .input(type({ id: type('string'), bid: type('string') })),
  deleteOrganisationsIdPaymentsBillingsBid: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/billings/{bid}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'deletePurchaseOrder',
    })
    .input(type({ id: type('string'), bid: type('string') })),
  getOrganisationsIdPaymentsBillingsBidPdf: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/billings/{bid}.pdf',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'getPdfInvoice',
    })
    .input(type({ id: type('string'), bid: type('string'), 'token?': type('string') })),
  getOrganisationsIdPaymentsFullpricePrice: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/fullprice/{price}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'priceWithTax',
    })
    .input(type({ id: type('string'), price: type('string') })),
  getOrganisationsIdPaymentsMethods: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/methods',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ id: type('string') })),
  postOrganisationsIdPaymentsMethods: oc
    .route({
      method: 'POST',
      path: '/organisations/{id}/payments/methods',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ id: type('string'), body: type('string') })),
  getOrganisationsIdPaymentsMethodsDefault: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/methods/default',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ id: type('string') })),
  putOrganisationsIdPaymentsMethodsDefault: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/methods/default',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(
      type({
        id: type('string'),
        'deviceData?': type('string'),
        token: type('string'),
        type: type("'NEW_CARD' | 'EXISTING_CARD'"),
      }),
    ),
  deleteOrganisationsIdPaymentsMethodsMId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/methods/{mId}',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ mId: type('string'), id: type('string') })),
  getOrganisationsIdPaymentsMonthlyinvoice: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/monthlyinvoice',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ id: type('string') })),
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit: oc
    .route({
      method: 'PUT',
      path: '/organisations/{id}/payments/monthlyinvoice/maxcredit',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ id: type('string') })),
  getOrganisationsIdPaymentsRecurring: oc
    .route({
      method: 'GET',
      path: '/organisations/{id}/payments/recurring',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ id: type('string') })),
  deleteOrganisationsIdPaymentsRecurring: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{id}/payments/recurring',
      tags: ['all', 'organisations', 'payments'],
      successDescription: 'deleteRecurrentPayment',
    })
    .input(type({ id: type('string') })),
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
    .input(type({ 'login?': type('string'), 'drop_tokens?': type('string') })),
  getPasswordForgottenKey: oc
    .route({
      method: 'GET',
      path: '/password_forgotten/{key}',
      tags: ['all', 'password_forgotten'],
      successDescription: 'confirmPasswordResetRequest',
    })
    .input(type({ key: type('string') })),
  postPasswordForgottenKey: oc
    .route({
      method: 'POST',
      path: '/password_forgotten/{key}',
      tags: ['all', 'password_forgotten'],
      successDescription: 'resetPasswordForgotten',
    })
    .input(type({ key: type('string'), 'pass?': type('string'), 'pass2?': type('string') })),
  getPaymentsAssetsPayButtonTokenButtonPng: oc
    .route({
      method: 'GET',
      path: '/payments/assets/pay_button/{token}/button.png',
      tags: ['all', 'payments'],
      successDescription: 'Status 200',
    })
    .input(type({ token: type('string') })),
  getPaymentsCouponsName: oc
    .route({
      method: 'GET',
      path: '/payments/coupons/{name}',
      tags: ['all', 'payments'],
      successDescription: 'getCoupon',
    })
    .input(type({ name: type('string') })),
  getPaymentsProviders: oc
    .route({
      method: 'GET',
      path: '/payments/providers',
      tags: ['all', 'payments'],
      successDescription: 'getAvailablePaymentProviders',
    })
    .output(type(PaymentProviderSchema).array()),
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
    .input(type({ bid: type('string') })),
  getProductsAddonproviders: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders',
      tags: ['all', 'products'],
      successDescription: 'getAddonProviders',
    })
    .output(type(ProviderSchema).array()),
  getProductsAddonprovidersProviderId: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders/{provider_id}',
      tags: ['all', 'products'],
      successDescription: 'getAddonProvider',
    })
    .input(type({ provider_id: type('string') }))
    .output(ProviderSchema),
  getProductsAddonprovidersProviderIdVersions: oc
    .route({
      method: 'GET',
      path: '/products/addonproviders/{provider_id}/versions',
      tags: ['all', 'products'],
      successDescription: 'Status 200',
    })
    .input(type({ provider_id: type('string') })),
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
    .input(type({ 'for?': type('string') }))
    .output(type(InstanceSchema).array()),
  getProductsInstancesTypeVersion: oc
    .route({
      method: 'GET',
      path: '/products/instances/{type}-{version}',
      tags: ['all', 'products'],
      successDescription: 'getAvailableInstance',
    })
    .input(
      type({
        type: type('string'),
        version: type('string'),
        'for?': type('string'),
        'app?': type('string'),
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
      type({ 'coupon?': type('string'), 'orgaId?': type('string'), 'currency?': type('string') }),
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
    .output(type(ZoneSchema).array()),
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
    .output(type(AddonSchema).array()),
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
    .input(type({ addonId: type('string') }))
    .output(AddonSchema),
  putSelfAddonsAddonId: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'Update addon informations',
    })
    .input(
      type({
        addonId: type('string'),
        name: type('string'),
        payment: PaymentDataSchema,
        plan: type('string'),
        providerId: type('string').describe(''),
        region: type('string'),
      }),
    ),
  deleteSelfAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/self/addons/{addonId}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'deprovisionAddon',
    })
    .input(type({ addonId: type('string') })),
  getSelfAddonsAddonIdApplications: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/applications',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getApplicationsLinkedToAddon',
    })
    .input(type({ addonId: type('string') }))
    .output(type(ApplicationSchema).array()),
  getSelfAddonsAddonIdEnv: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/env',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getAddonEnv',
    })
    .input(type({ addonId: type('string') }))
    .output(type(ListEnvSchema).array()),
  putSelfAddonsAddonIdPlan: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}/plan',
      tags: ['all', 'addons', 'self'],
      successDescription: 'Update plan of an add-on.',
    })
    .input(
      type({
        addonId: type('string'),
        features: type(WannabePlanFeatureSchema).array(),
        name: type('string'),
        price: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        slug: type('string'),
      }),
    ),
  getSelfAddonsAddonIdSso: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/sso',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getSSOData',
    })
    .input(type({ addonId: type('string') }))
    .output(SsoSchema),
  getSelfAddonsAddonIdTags: oc
    .route({
      method: 'GET',
      path: '/self/addons/{addonId}/tags',
      tags: ['all', 'addons', 'self'],
      successDescription: 'getAddonTags',
    })
    .input(type({ addonId: type('string') })),
  putSelfAddonsAddonIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/self/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'addAddonTag',
    })
    .input(type({ tag: type('string'), addonId: type('string'), body: type('string') })),
  deleteSelfAddonsAddonIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/self/addons/{addonId}/tags/{tag}',
      tags: ['all', 'addons', 'self'],
      successDescription: 'deleteAddonTag',
    })
    .input(type({ tag: type('string'), addonId: type('string') })),
  getSelfApplications: oc
    .route({
      method: 'GET',
      path: '/self/applications',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplications',
    })
    .output(type(ApplicationSchema).array()),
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
    .input(type({ appId: type('string') }))
    .output(ApplicationSchema),
  putSelfApplicationsAppId: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplication',
    })
    .input(
      type({
        appId: type('string'),
        'archived?': type('boolean'),
        'cancelOnPush?': type('boolean'),
        deploy: type('string'),
        'description?': type('string'),
        enabled: type('boolean'),
        'favourite?': type('boolean'),
        'homogeneous?': type('boolean'),
        'instanceType?': type('string'),
        'instanceVariant?': type('string'),
        'instanceVersion?': type('string'),
        'maxFlavor?': type('string'),
        maxInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minFlavor?': type('string'),
        minInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        name: type('string'),
        'oauthApp?': WannabeOauthAppSchema,
        'oauthAppId?': type('string'),
        'oauthService?': type('string'),
        'separateBuild?': type('boolean'),
        'shutdownable?': type('boolean'),
        'stickySessions?': type('boolean'),
        'tags?': type('string[]'),
        zone: type('string'),
      }),
    ),
  deleteSelfApplicationsAppId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplication',
    })
    .input(type({ appId: type('string') })),
  getSelfApplicationsAppIdAddons: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getAddonsLinkedToApplication',
    })
    .input(type({ appId: type('string') }))
    .output(type(AddonSchema).array()),
  postSelfApplicationsAppIdAddons: oc
    .route({
      method: 'POST',
      path: '/self/applications/{appId}/addons',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'linkAddonToApplication',
    })
    .input(type({ appId: type('string'), body: type('string') })),
  getSelfApplicationsAppIdAddonsEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/addons/env',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'getEnvOfAddonsLinkedToApplication',
    })
    .input(type({ appId: type('string') }))
    .output(type(EnvSchema).array()),
  deleteSelfApplicationsAppIdAddonsAddonId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/addons/{addonId}',
      tags: ['all', 'addons', 'applications', 'self'],
      successDescription: 'unlinkAddonFromApplication',
    })
    .input(type({ appId: type('string'), addonId: type('string') })),
  putSelfApplicationsAppIdBranch: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/branch',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string') })),
  getSelfApplicationsAppIdBranches: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/branches',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string') })),
  putSelfApplicationsAppIdBuildflavor: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/buildflavor',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string') })),
  getSelfApplicationsAppIdDependencies: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependencies',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDependencies',
    })
    .input(type({ appId: type('string') }))
    .output(type(ApplicationSchema).array()),
  getSelfApplicationsAppIdDependenciesEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependencies/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Get env variables defined by application dependencies',
    })
    .input(type({ appId: type('string') })),
  putSelfApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addApplicationDependency',
    })
    .input(
      type({
        dependencyId: type('string'),
        appId: type('string'),
        'archived?': type('boolean'),
        'cancelOnPush?': type('boolean'),
        deploy: type('string'),
        'description?': type('string'),
        enabled: type('boolean'),
        'favourite?': type('boolean'),
        'homogeneous?': type('boolean'),
        'instanceType?': type('string'),
        'instanceVariant?': type('string'),
        'instanceVersion?': type('string'),
        'maxFlavor?': type('string'),
        maxInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minFlavor?': type('string'),
        minInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        name: type('string'),
        'oauthApp?': WannabeOauthAppSchema,
        'oauthAppId?': type('string'),
        'oauthService?': type('string'),
        'separateBuild?': type('boolean'),
        'shutdownable?': type('boolean'),
        'stickySessions?': type('boolean'),
        'tags?': type('string[]'),
        zone: type('string'),
      }),
    ),
  deleteSelfApplicationsAppIdDependenciesDependencyId: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/dependencies/{dependencyId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplicationDependency',
    })
    .input(type({ dependencyId: type('string'), appId: type('string') })),
  getSelfApplicationsAppIdDependents: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/dependents',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDependents',
    })
    .input(type({ appId: type('string') }))
    .output(type(ApplicationSchema).array()),
  getSelfApplicationsAppIdDeployments: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/deployments',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationDeployments',
    })
    .input(
      type({
        appId: type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
        'action?': type('string'),
      }),
    )
    .output(type(DeploymentSchema).array()),
  getSelfApplicationsAppIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/deployments/{deploymentId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string'), deploymentId: type('string') })),
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/deployments/{deploymentId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'cancelDeploy',
    })
    .input(type({ appId: type('string'), deploymentId: type('string') })),
  getSelfApplicationsAppIdEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnv',
    })
    .input(type({ appId: type('string') }))
    .output(type(ListEnvSchema).array()),
  putSelfApplicationsAppIdEnv: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnvironment',
    })
    .input(type({ appId: type('string'), name: type('string'), value: type('string') })),
  putSelfApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'editApplicationEnv',
    })
    .input(
      type({
        appId: type('string'),
        envName: type('string'),
        name: type('string'),
        value: type('string'),
      }),
    ),
  deleteSelfApplicationsAppIdEnvEnvName: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/env/{envName}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'removeApplicationEnv',
    })
    .input(type({ appId: type('string'), envName: type('string') })),
  getSelfApplicationsAppIdExposedEnv: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string') })),
  putSelfApplicationsAppIdExposedEnv: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/exposed_env',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ appId: type('string') })),
  getSelfApplicationsAppIdInstances: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationInstances',
    })
    .input(type({ appId: type('string') }))
    .output(type(InstanceSchema).array()),
  postSelfApplicationsAppIdInstances: oc
    .route({
      method: 'POST',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'redeployApplication',
    })
    .input(type({ appId: type('string'), 'commit?': type('string') })),
  deleteSelfApplicationsAppIdInstances: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/instances',
      tags: ['all', 'applications', 'self'],
      successDescription: 'undeployApplication',
    })
    .input(type({ appId: type('string') })),
  getSelfApplicationsAppIdInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/instances/{instanceId}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ instanceId: type('string'), appId: type('string') })),
  getSelfApplicationsAppIdTags: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/tags',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getApplicationTags',
    })
    .input(type({ appId: type('string') })),
  putSelfApplicationsAppIdTagsTag: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addApplicationTag',
    })
    .input(type({ appId: type('string'), tag: type('string'), body: type('string') })),
  deleteSelfApplicationsAppIdTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/tags/{tag}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'deleteApplicationTag',
    })
    .input(type({ appId: type('string'), tag: type('string') })),
  getSelfApplicationsAppIdVhosts: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/vhosts',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getVhosts',
    })
    .input(type({ appId: type('string') }))
    .output(type(VhostSchema).array()),
  getSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'GET',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'getFavouriteVhost',
    })
    .input(type({ appId: type('string') }))
    .output(VhostSchema),
  putSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'markFavouriteVhost',
    })
    .input(type({ appId: type('string'), fqdn: type('string') })),
  deleteSelfApplicationsAppIdVhostsFavourite: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/vhosts/favourite',
      tags: ['all', 'applications', 'self'],
      successDescription: 'unmarkFavouriteVhost',
    })
    .input(type({ appId: type('string') })),
  putSelfApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'PUT',
      path: '/self/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'addVhost',
    })
    .input(type({ appId: type('string'), domain: type('string'), fqdn: type('string') })),
  deleteSelfApplicationsAppIdVhostsDomain: oc
    .route({
      method: 'DELETE',
      path: '/self/applications/{appId}/vhosts/{domain}',
      tags: ['all', 'applications', 'self'],
      successDescription: 'removeVhost',
    })
    .input(type({ appId: type('string'), domain: type('string') })),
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
    .input(type({ 'cli_token?': type('string') })),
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
    .output(type(ConsumerSchema).array()),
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
    .input(type({ key: type('string') }))
    .output(ConsumerSchema),
  putSelfConsumersKey: oc
    .route({
      method: 'PUT',
      path: '/self/consumers/{key}',
      tags: ['all', 'self'],
      successDescription: 'PUT same consumer data as in POST.',
    })
    .input(
      type({
        key: type('string'),
        baseUrl: URLSchema,
        'description?': type('string'),
        name: type('string'),
        'picture?': type('string').describe(''),
        rights: type({ activated: 'boolean', right: 'string' }),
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
    .input(type({ key: type('string') })),
  getSelfConsumersKeySecret: oc
    .route({
      method: 'GET',
      path: '/self/consumers/{key}/secret',
      tags: ['all', 'self'],
      successDescription: 'getConsumerSecret',
    })
    .input(type({ key: type('string') }))
    .output(SecretSchema),
  getSelfConsumptions: oc
    .route({
      method: 'GET',
      path: '/self/consumptions',
      tags: ['all', 'self'],
      successDescription: 'getConsumptions',
    })
    .input(type({ 'appId?': type('string'), 'from?': type('string'), 'to?': type('string') }))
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
    .input(type({ email: type('string'), body: type('string') })),
  deleteSelfEmailsEmail: oc
    .route({
      method: 'DELETE',
      path: '/self/emails/{email}',
      tags: ['all', 'self'],
      successDescription: 'removeEmailAddress',
    })
    .input(type({ email: type('string') })),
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
    .output(type(InstanceSchema).array()),
  getSelfKeys: oc
    .route({
      method: 'GET',
      path: '/self/keys',
      tags: ['all', 'self'],
      successDescription: 'getSshKeys',
    })
    .output(type(KeySchema).array()),
  putSelfKeysKey: oc
    .route({
      method: 'PUT',
      path: '/self/keys/{key}',
      tags: ['all', 'self'],
      successDescription: 'addSshKey',
    })
    .input(type({ key: type('string'), body: type('string') })),
  deleteSelfKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/self/keys/{key}',
      tags: ['all', 'self'],
      successDescription: 'removeSshKey',
    })
    .input(type({ key: type('string') })),
  postSelfMfaKind: oc
    .route({
      method: 'POST',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ kind: type('string') })),
  putSelfMfaKind: oc
    .route({
      method: 'PUT',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ kind: type('string') })),
  deleteSelfMfaKind: oc
    .route({
      method: 'DELETE',
      path: '/self/mfa/{kind}',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ kind: type('string') })),
  getSelfMfaKindBackupcodes: oc
    .route({
      method: 'GET',
      path: '/self/mfa/{kind}/backupcodes',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ kind: type('string') })),
  postSelfMfaKindConfirmation: oc
    .route({
      method: 'POST',
      path: '/self/mfa/{kind}/confirmation',
      tags: ['all', 'self'],
      successDescription: 'Status 200',
    })
    .input(type({ kind: type('string') })),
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
    .input(type({ bid: type('string') })),
  putSelfPaymentsBillingsBid: oc
    .route({
      method: 'PUT',
      path: '/self/payments/billings/{bid}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'choosePaymentProvider',
    })
    .input(type({ bid: type('string') })),
  deleteSelfPaymentsBillingsBid: oc
    .route({
      method: 'DELETE',
      path: '/self/payments/billings/{bid}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'deletePurchaseOrder',
    })
    .input(type({ bid: type('string') })),
  getSelfPaymentsBillingsBidPdf: oc
    .route({
      method: 'GET',
      path: '/self/payments/billings/{bid}.pdf',
      tags: ['all', 'payments', 'self'],
      successDescription: 'getPdfInvoice',
    })
    .input(type({ bid: type('string'), 'token?': type('string') })),
  getSelfPaymentsFullpricePrice: oc
    .route({
      method: 'GET',
      path: '/self/payments/fullprice/{price}',
      tags: ['all', 'payments', 'self'],
      successDescription: 'priceWithTax',
    })
    .input(type({ price: type('string') })),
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
    .input(type({ mId: type('string') })),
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
    .output(type(TokenSchema).array()),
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
    .input(type({ token: type('string') })),
  getSelfValidateEmail: oc
    .route({
      method: 'GET',
      path: '/self/validate_email',
      tags: ['all', 'self'],
      successDescription: 'validateEmail',
    })
    .input(type({ 'validationKey?': type('string') })),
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
      type({
        'invitationKey?': type('string'),
        'addonBetaInvitationKey?': type('string'),
        'email?': type('string'),
        'pass?': type('string'),
        'url_next?': type('string'),
        'terms?': type('string'),
        'address?': type('string'),
        'city?': type('string'),
        'country?': type('string'),
        'lang?': type('string'),
        'name?': type('string'),
        password: type('string'),
        'phone?': type('string'),
        'zipcode?': type('string'),
      }),
    ),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['all', 'users'],
      successDescription: 'getUser',
    })
    .input(type({ id: type('string') }))
    .output(UserSchema),
  getUsersIdApplications: oc
    .route({
      method: 'GET',
      path: '/users/{id}/applications',
      tags: ['all', 'applications', 'users'],
      successDescription: 'getApplications',
    })
    .input(type({ id: type('string') }))
    .output(type(ApplicationSchema).array()),
  getUsersUserIdGitInfo: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/git-info',
      tags: ['all', 'users'],
      successDescription: 'getGitInfo',
    })
    .input(type({ userId: type('string') })),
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
    .input(type({ matomoId: type('string') })),
  getV3LogsAppId: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}',
      tags: ['all', 'logs'],
      description: 'Fetch the logs for a given application',
    })
    .input(type({ appId: type('string') })),
  getV3LogsAppIdDrains: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
    })
    .input(type({ appId: type('string') })),
  postV3LogsAppIdDrains: oc
    .route({
      method: 'POST',
      path: '/v3/logs/{appId}/drains',
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      successStatus: 201,
    })
    .input(type({ appId: type('string') })),
  getV3LogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
    })
    .input(type({ appId: type('string') })),
  deleteV3LogsAppIdDrainsIdOrUrl: oc
    .route({
      method: 'DELETE',
      path: '/v3/logs/{appId}/drains/:idOrUrl',
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      successStatus: 204,
    })
    .input(type({ appId: type('string') })),
  getV3LogsAppIdLogsChunked: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/logs-chunked',
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
    })
    .input(type({ appId: type('string') })),
  getV3LogsAppIdLogsSocket: oc
    .route({
      method: 'GET',
      path: '/v3/logs/{appId}/logs-socket',
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
    })
    .input(type({ appId: type('string') })),
  getV4AddonProvidersAddonMatomoAddonsMatomoId: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/addon-matomo/addons/{matomoId}',
      tags: ['all', 'addons'],
      summary: 'Get Matomo addon',
    })
    .input(type({ matomoId: type('string') })),
  getV4AddonProvidersAddonMatomoTokenValidate: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/addon-matomo/token/validate',
      tags: ['all'],
      summary: 'Validate a keycloak token',
    })
    .input(type({ 'keycloakToken?': type('string') })),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderId: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}',
      tags: ['all', 'addons'],
      summary: 'Get Addon provider configuration',
      successDescription: 'requested config provider object',
    })
    .input(type({ configurationProviderId: type('string') }))
    .output(AddonConfigProviderViewSchema),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: oc
    .route({
      method: 'GET',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
      tags: ['all', 'addons'],
      summary: "Get provider's addon environment",
      successDescription: 'config provider environment variables',
    })
    .input(type({ configurationProviderId: type('string') }))
    .output(type(EnvVarSchema).array()),
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: oc
    .route({
      method: 'PUT',
      path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
      tags: ['all', 'addons'],
      summary: "Update provider's addon environment",
      successDescription: 'updated config providers environment variables',
    })
    .input(type({ configurationProviderId: type('string') }))
    .output(type(EnvVarSchema).array()),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List Network Groups',
      description: 'Lists Network Groups from an owner.',
      successDescription: 'Success',
    })
    .input(type({ ownerId: type('string') }))
    .output(type(NetworkGroupSchema).array()),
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
    .input(type({ ownerId: type('string') }))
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
    .input(type({ ownerId: type('string'), networkGroupId: type('string') }))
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
    .input(type({ ownerId: type('string'), networkGroupId: type('string') })),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers: oc
    .route({
      method: 'POST',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Add external peer',
      description: 'Adds an external peer to a Network Group.',
      successDescription: 'Success',
    })
    .input(type({ ownerId: type('string'), networkGroupId: type('string') }))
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
    .input(
      type({ ownerId: type('string'), networkGroupId: type('string'), peerId: type('string') }),
    ),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List members',
      description: 'Lists members in a Network Group.',
      successDescription: 'Success',
    })
    .input(type({ ownerId: type('string'), networkGroupId: type('string') }))
    .output(type(Schema1Schema).array()),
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
      type({
        ownerId: type('string'),
        networkGroupId: type('string'),
        email: type('string'),
        'job?': type('string'),
        role: type('string'),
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
    .input(
      type({ ownerId: type('string'), networkGroupId: type('string'), memberId: type('string') }),
    )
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
    .input(
      type({ ownerId: type('string'), networkGroupId: type('string'), memberId: type('string') }),
    ),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List peers',
      description: 'Lists peers in a Network Group.',
      successDescription: 'Success',
    })
    .input(type({ ownerId: type('string'), networkGroupId: type('string') }))
    .output(type(PeerSchema).array()),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Get peer',
      description: 'Gets details of a Network Group peer.',
      successDescription: 'Success',
    })
    .input(
      type({ ownerId: type('string'), networkGroupId: type('string'), peerId: type('string') }),
    )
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
    .input(
      type({ ownerId: type('string'), networkGroupId: type('string'), peerId: type('string') }),
    ),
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
      .input(
        type({ ownerId: type('string'), networkGroupId: type('string'), peerId: type('string') }),
      )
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
      .input(
        type({ ownerId: type('string'), networkGroupId: type('string'), peerId: type('string') }),
      ),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream: oc
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/stream',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Network Group SSE',
      description: 'Retrieves the current Network Group details as a Server Sent Event.',
      successDescription: 'Success',
    })
    .input(type({ ownerId: type('string'), networkGroupId: type('string') })),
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
    .input(type({ addonId: type('string') })),
  getVendorApps: oc
    .route({
      method: 'GET',
      path: '/vendor/apps',
      tags: ['all', 'vendor'],
      successDescription: 'listApps',
    })
    .input(
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(ApplicationSchema).array()),
  getVendorAppsAddonId: oc
    .route({
      method: 'GET',
      path: '/vendor/apps/{addonId}',
      tags: ['all', 'vendor'],
      successDescription: 'getApplicationInfo',
    })
    .input(type({ addonId: type('string') })),
  putVendorAppsAddonId: oc
    .route({
      method: 'PUT',
      path: '/vendor/apps/{addonId}',
      tags: ['all', 'vendor'],
      successDescription: 'editApplicationConfiguration',
    })
    .input(type({ addonId: type('string') })),
  postVendorAppsAddonIdConsumptions: oc
    .route({
      method: 'POST',
      path: '/vendor/apps/{addonId}/consumptions',
      tags: ['all', 'vendor'],
      successDescription: 'Status 200',
    })
    .input(type({ addonId: type('string'), cost: type('number') })),
  putVendorAppsAddonIdMigrationCallback: oc
    .route({
      method: 'PUT',
      path: '/vendor/apps/{addonId}/migration_callback',
      tags: ['all', 'vendor'],
      successDescription: 'Status 200',
    })
    .input(
      type({ addonId: type('string'), 'plan_id?': type('string'), 'region?': type('string') }),
    ),
}
