import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountLogSchema,
  AccountSchema,
  AccountTypeSchema,
  AlertSchema,
  AuthProviderSchema,
  CategorySchema,
  CertificateSchema,
  ClientSchema,
  ConfigLogSchema,
  ConnectionLogSchema,
  ConnectionSchema,
  ConnectionSourceSchema,
  ConnectorCategorySchema,
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
  FileSchema,
  KeywordSchema,
  ProfileSchema,
  Psd2RegistrationLogSchema,
  Psd2RegistrationSchema,
  TransactionInformationSchema,
  TransactionSchema,
  TransactionsClusterSchema,
  UserSchema,
  WebhookLogSchema,
  WebhookSchema,
} from './components'

export const contract = {
  getAccountTypes: oc
    .route({
      method: 'GET',
      path: '/account_types',
      tags: ['Banks'],
      summary: 'Get account types',
      successDescription: 'accounttypes',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        accounttypes: type(AccountTypeSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getAccountTypesIdAccountType: oc
    .route({
      method: 'GET',
      path: '/account_types/{id_account_type}',
      tags: ['Banks'],
      summary: 'Get an account type',
      successDescription: 'Successful GET on AccountType resource',
    })
    .input(
      type({
        id_account_type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AccountTypeSchema),
  postAdminJwt: oc
    .route({
      method: 'POST',
      path: '/admin/jwt',
      tags: ['Authentication'],
      summary: 'Generate a jwt manage token',
      description:
        'This endpoint generates a new jwt manage token. It requires an admin manage token to be used<br><br>',
    })
    .output(type({ jwt_token: 'unknown', payload: 'unknown' })),
  postAuthInit: oc
    .route({
      method: 'POST',
      path: '/auth/init',
      tags: ['Authentication'],
      summary: 'Create a new anonymous user',
      description:
        'This endpoint creates a new temporary token related to a new anonymous user.<br><br>It will expire 30 minutes after.<br><br>Note: if you supply client_id and client_secret, or if you call this endpoint with the manage_token, the token will be permanent.<br><br>',
    })
    .output(
      type({
        auth_token: type('string').describe('new token created for the new anonymous user'),
        'expires_in?': type('number.integer').describe('duration in seconds of the token validity'),
        type: type('string').describe('type of the token'),
      }),
    ),
  postAuthJwt: oc
    .route({
      method: 'POST',
      path: '/auth/jwt',
      tags: ['Authentication'],
      summary: 'Generate a user jwt token',
      description:
        'This endpoint generates a new jwt token for the user. This token will last the time in minutes given by the config key auth.default_token_expire (permanent if this the parameter expire=False is given)<br><br>',
    })
    .output(
      type({
        jwt_token: type('string').describe('the jwt token'),
        payload: type({}).describe('the payload contained in the jwt token'),
      }),
    ),
  postAuthRenew: oc
    .route({
      method: 'POST',
      path: '/auth/renew',
      tags: ['Authentication'],
      summary: 'Get a new access token given an user id and client credentials',
    })
    .output(
      type({
        access_token: type('string').describe(
          'the access token transformed from the temporary one',
        ),
        token_type: type('string').describe('the access token type'),
      }),
    ),
  postAuthToken: oc
    .route({
      method: 'POST',
      path: '/auth/token',
      tags: ['PFM'],
      summary: 'Login to API with credentials',
      description:
        'Request a new user token by giving an username and a password. Or a manage payment token by giving a client<br><br><br><br>',
    })
    .output(
      type({
        'expires_in?': type('number.integer').describe('duration in seconds of the token validity'),
        scope: type('string').describe('the token scope'),
        token: type('string').describe('the requested token'),
      }),
    ),
  deleteAuthToken: oc.route({
    method: 'DELETE',
    path: '/auth/token',
    tags: ['Authentication', 'PFM'],
    summary: 'Remove user access',
    description: 'This endpoint removes the token in use.<br><br>',
    successDescription: 'standard HTTP response',
  }),
  postAuthTokenAccess: oc
    .route({
      method: 'POST',
      path: '/auth/token/access',
      tags: ['Authentication'],
      summary: 'Transform a temporary code to a access_token',
      description:
        'In order to register a new user with the OAuth 2 process, the client has to call this endpoint to request a granted access_token with the received temporary code.<br><br>',
    })
    .output(
      type({
        access_token: type('string').describe(
          'the access token transformed from the temporary one',
        ),
        token_type: type('string').describe('the access token type'),
      }),
    ),
  getAuthTokenCode: oc
    .route({
      method: 'GET',
      path: '/auth/token/code',
      tags: ['Authentication'],
      summary: 'Generate a user temporary token',
      description:
        "This endpoint generates a new temporary token for the user.<br><br>In case the access_token is used by a trusted device, and you want to let another one (for example a web browser) access to user resources, use this service to create a token which will expire in 30 minutes.<br><br>Additionally, you can also generate a temporary single-use token by specifying 'type=singleAccess' as query parameter. A single-use token can only be used once no matter the endpoint being accessed.<br><br>",
    })
    .output(
      type({
        access: type('string').describe('the reusability of a token (standard or single use)'),
        code: type('string').describe('the temporary token'),
        expires_in: type('number.integer').describe('duration in seconds of the token validity'),
        type: type({}).describe('the token type'),
      }),
    ),
  getBanks: oc
    .route({
      method: 'GET',
      path: '/banks',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connectors',
      successDescription: 'banks',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        banks: type(ConnectorSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postBanksCategories: oc
    .route({
      method: 'POST',
      path: '/banks/categories',
      tags: ['Banks'],
      summary: 'Create bank categories',
      description: 'It requires the name of the category to be created<br><br>',
      successDescription: 'Successful POST on ConnectorCategory resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(ConnectorCategorySchema),
  postBanksCategoriesIdCategory: oc
    .route({
      method: 'POST',
      path: '/banks/categories/{id_category}',
      tags: ['Banks'],
      summary: 'Edit a bank categories',
      description: 'Edit the name for the supplied category.<br><br>',
      successDescription: 'Successful POST on ConnectorCategory resource',
    })
    .input(
      type({
        id_category: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorCategorySchema),
  deleteBanksCategoriesIdCategory: oc
    .route({
      method: 'DELETE',
      path: '/banks/categories/{id_category}',
      tags: ['Banks'],
      summary: 'Delete the supplied category',
      successDescription: 'Successful DELETE on ConnectorCategory resource',
    })
    .input(
      type({
        id_category: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorCategorySchema),
  getBanksIdBank: oc
    .route({
      method: 'GET',
      path: '/banks/{id_bank}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get a connector',
      successDescription: 'Successful GET on Connector resource',
    })
    .input(
      type({
        id_bank: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSchema),
  getBanksIdConnectorConnections: oc
    .route({
      method: 'GET',
      path: '/banks/{id_connector}/connections',
      tags: ['Banks', 'Connections'],
      summary:
        'Get a subset of id_connection for a given bank. Different selection methode are possible',
      description:
        "By default, it selects a set of 3 connections with the 'diversity' method<br><br>",
      successDescription: 'connections',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'method?': type('string'),
        'n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'occurences?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string'),
        'minutes_without_sync?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getBanksIdConnectorLogos: oc
    .route({
      method: 'GET',
      path: '/banks/{id_connector}/logos',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getBanksIdConnectorLogosMain: oc
    .route({
      method: 'GET',
      path: '/banks/{id_connector}/logos/main',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getBanksIdConnectorLogosThumbnail: oc
    .route({
      method: 'GET',
      path: '/banks/{id_connector}/logos/thumbnail',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getBanksIdConnectorSources: oc
    .route({
      method: 'GET',
      path: '/banks/{id_connector}/sources',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connector sources',
      successDescription: 'sources',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        sources: type(ConnectorSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getBanksIdConnectorSourcesIdConnectorSourceFields: oc
    .route({
      method: 'GET',
      path: '/banks/{id_connector}/sources/{id_connector_source}/fields',
      tags: ['Connections', 'Banks'],
      summary: 'Get fields specific to a domain and a source',
      successDescription: 'source_fields',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_connector_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        source_fields: type(ConnectorSourceFieldSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getBanksIdConnectorSourcesIdSource: oc
    .route({
      method: 'GET',
      path: '/banks/{id_connector}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get the connector source',
      successDescription: 'Successful GET on ConnectorSource resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSourceSchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['Banks'],
      summary: 'Get all categories',
      description: 'Ressource to get all existing categories<br><br>',
      successDescription: 'categories',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        categories: type(CategorySchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postCategoriesKeywords: oc
    .route({
      method: 'POST',
      path: '/categories/keywords',
      tags: ['Banks'],
      summary: 'Add a new keyword associated with a category in the database.',
      description:
        'If the keyword already exists the keyword is not added. Used for the categorization of transactions.<br><br>Form params: - id_category (integer): a reference towards the category associated with the keyword - keyword (string): the searched keyword - income (bool): 1 if the associated category represents an income else 0 - priority (integer): sets the priority for the keyword, used when categorizing<br><br>',
      successDescription: 'Successful POST on Keyword resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(KeywordSchema),
  deleteCategoriesKeywordsIdKeyword: oc
    .route({
      method: 'DELETE',
      path: '/categories/keywords/{id_keyword}',
      tags: ['Banks'],
      summary: 'Delete a particular key-value pair on a transaction.',
      successDescription: 'Successful DELETE on Keyword resource',
    })
    .input(
      type({
        id_keyword: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(KeywordSchema),
  postCategorize: oc
    .route({
      method: 'POST',
      path: '/categorize',
      tags: ['Banks'],
      summary: 'categorize transactions without storing them',
      description:
        'It requires an array of transaction dictionaries. Any fields of transactions that are not required will be kept in the response. The response contains the list of transactions with two more fields: id_category and state (it indicates how the transaction has been categorized)<br><br>',
    })
    .output(type({ failed: 'unknown', total: 'unknown', transactions: 'unknown' })),
  getCertificateType: oc
    .route({
      method: 'GET',
      path: '/certificate/{type}',
      tags: ['Authentication'],
      summary: 'Get the latest certificate of a type',
      successDescription: 'Successful GET on Certificate resource',
    })
    .input(type({ type: type('string'), 'expand?': type('string') }))
    .output(CertificateSchema),
  getClients: oc
    .route({
      method: 'GET',
      path: '/clients',
      tags: ['Administration'],
      summary: 'List clients',
      successDescription: 'clients',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        clients: type(ClientSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postClients: oc
    .route({
      method: 'POST',
      path: '/clients',
      tags: ['Administration'],
      summary: 'Create a client',
      successDescription: 'Successful POST on Client resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(ClientSchema),
  getClientsIdClient: oc
    .route({
      method: 'GET',
      path: '/clients/{id_client}',
      tags: ['Administration'],
      summary: 'Get information about a client',
      description:
        'If you use the manage_token or a configuration token, you will get also the client secret.<br><br>',
      successDescription: 'Successful GET on Client resource',
    })
    .input(
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ClientSchema),
  putClientsIdClient: oc
    .route({
      method: 'PUT',
      path: '/clients/{id_client}',
      tags: ['Administration'],
      summary: 'Update a client',
      successDescription: 'Successful PUT on Client resource',
    })
    .input(
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ClientSchema),
  deleteClientsIdClient: oc
    .route({
      method: 'DELETE',
      path: '/clients/{id_client}',
      tags: ['Administration'],
      summary: 'Delete a client',
      successDescription: 'Successful DELETE on Client resource',
    })
    .input(
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ClientSchema),
  postClientsIdClientLogo: oc
    .route({
      method: 'POST',
      path: '/clients/{id_client}/logo',
      tags: ['Administration'],
      summary: 'Update the client logo',
      successDescription: 'Successful POST on File resource',
    })
    .input(
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(FileSchema),
  deleteClientsIdClientLogo: oc
    .route({
      method: 'DELETE',
      path: '/clients/{id_client}/logo',
      tags: ['Administration'],
      summary: 'Delete the client logo',
      successDescription: 'Successful DELETE on File resource',
    })
    .input(
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(FileSchema),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Administration'],
      summary: 'Get configuration of the API.',
      description: '<br><br>',
      successDescription: 'standard HTTP response',
    })
    .input(type({ 'search?': type('string') })),
  postConfig: oc.route({
    method: 'POST',
    path: '/config',
    tags: ['Administration'],
    summary: 'Insert/update configuration key(s)/value(s) on the API.',
    successDescription: 'standard HTTP response',
  }),
  getConfigLogs: oc
    .route({
      method: 'GET',
      path: '/config/logs',
      tags: ['Administration'],
      summary: 'Get configuration change history of the API.',
      description: '<br><br>',
      successDescription: 'configlogs',
    })
    .input(
      type({
        'search?': type('string'),
        'type?': type('string'),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        configlogs: type(ConfigLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getConnections: oc
    .route({
      method: 'GET',
      path: '/connections',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connections without a user',
      successDescription: 'connections',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getConnectionsIdConnectionLogs: oc
    .route({
      method: 'GET',
      path: '/connections/{id_connection}/logs',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      successDescription: 'connectionlogs',
    })
    .input(
      type({
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': type('string'),
        'id_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_connector?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'connector_uuid?': type('string'),
        'error?': type('string'),
        'id_source?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectionlogs: type(ConnectionLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getConnectionsIdConnectionSources: oc
    .route({
      method: 'GET',
      path: '/connections/{id_connection}/sources',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection sources',
      successDescription: 'sources',
    })
    .input(
      type({
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        sources: type(ConnectionSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postConnectionsIdConnectionSourcesIdSource: oc
    .route({
      method: 'POST',
      path: '/connections/{id_connection}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: '"',
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      successDescription: 'Successful POST on ConnectionSource resource',
    })
    .input(
      type({
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSourceSchema),
  putConnectionsIdConnectionSourcesIdSource: oc
    .route({
      method: 'PUT',
      path: '/connections/{id_connection}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Update connection source',
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      successDescription: 'Successful PUT on ConnectionSource resource',
    })
    .input(
      type({
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSourceSchema),
  deleteConnectionsIdConnectionSourcesIdSource: oc
    .route({
      method: 'DELETE',
      path: '/connections/{id_connection}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Disable a connection source',
      description:
        'This will make it so the specified source will not be synchronized anymore.<br><br>',
      successDescription: 'Successful DELETE on ConnectionSource resource',
    })
    .input(
      type({
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSourceSchema),
  getConnectors: oc
    .route({
      method: 'GET',
      path: '/connectors',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connectors',
      successDescription: 'connectors',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        connectors: type(ConnectorSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postConnectors: oc
    .route({
      method: 'POST',
      path: '/connectors',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Request a new connector',
      description: 'Send a request to add a new connector<br><br>',
      successDescription: 'Successful POST on Connector resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(ConnectorSchema),
  putConnectors: oc
    .route({
      method: 'PUT',
      path: '/connectors',
      tags: ['Banks'],
      summary: 'Enable/disable several connectors',
      successDescription: 'Successful PUT on Connector resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(ConnectorSchema),
  getConnectorsIdConnector: oc
    .route({
      method: 'GET',
      path: '/connectors/{id_connector}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get a connector',
      successDescription: 'Successful GET on Connector resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSchema),
  putConnectorsIdConnector: oc
    .route({
      method: 'PUT',
      path: '/connectors/{id_connector}',
      tags: ['Banks'],
      summary: 'Edit the provided connector',
      description: '<br><br>',
      successDescription: 'Successful PUT on Connector resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSchema),
  getConnectorsIdConnectorLogos: oc
    .route({
      method: 'GET',
      path: '/connectors/{id_connector}/logos',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postConnectorsIdConnectorLogos: oc
    .route({
      method: 'POST',
      path: '/connectors/{id_connector}/logos',
      tags: ['Banks', 'Providers'],
      summary: 'Create a connector Logo',
      description:
        'This endpoint creates a connector logo. You can either pass a file to as a parameter to insert and link it with the connector or pass an id_file to link a connector with an existing file. Will fail if the file is already linked with that connector.<br><br>Form params: - id_file (integer): The id of the file to link with that connector. - img (string): Path to the image to link with that connector.<br><br>',
      successDescription: 'Successful POST on ConnectorLogo resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorLogoSchema),
  putConnectorsIdConnectorLogos: oc
    .route({
      method: 'PUT',
      path: '/connectors/{id_connector}/logos',
      tags: ['Banks', 'Providers'],
      summary: 'Create or Update a connector Logo',
      description:
        'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
      successDescription: 'Successful PUT on ConnectorLogo resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorLogoSchema),
  getConnectorsIdConnectorLogosMain: oc
    .route({
      method: 'GET',
      path: '/connectors/{id_connector}/logos/main',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getConnectorsIdConnectorLogosThumbnail: oc
    .route({
      method: 'GET',
      path: '/connectors/{id_connector}/logos/thumbnail',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  putConnectorsIdConnectorLogosIdLogo: oc
    .route({
      method: 'PUT',
      path: '/connectors/{id_connector}/logos/{id_logo}',
      tags: ['Banks', 'Providers'],
      summary: 'Create or Update a connector Logo.',
      description:
        'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
      successDescription: 'Successful PUT on ConnectorLogo resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_logo: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorLogoSchema),
  deleteConnectorsIdConnectorLogosIdLogo: oc
    .route({
      method: 'DELETE',
      path: '/connectors/{id_connector}/logos/{id_logo}',
      tags: ['Banks', 'Providers'],
      summary: 'Delete a single Logo object.',
      successDescription: 'Successful DELETE on ConnectorLogo resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_logo: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorLogoSchema),
  getConnectorsIdConnectorSources: oc
    .route({
      method: 'GET',
      path: '/connectors/{id_connector}/sources',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connector sources',
      successDescription: 'sources',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        sources: type(ConnectorSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  putConnectorsIdConnectorSources: oc
    .route({
      method: 'PUT',
      path: '/connectors/{id_connector}/sources',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Edit several connector sources',
      successDescription: 'Successful PUT on ConnectorSource resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSourceSchema),
  getConnectorsIdConnectorSourcesIdConnectorSourceFields: oc
    .route({
      method: 'GET',
      path: '/connectors/{id_connector}/sources/{id_connector_source}/fields',
      tags: ['Connections', 'Banks'],
      summary: 'Get fields specific to a domain and a source',
      successDescription: 'source_fields',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_connector_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        source_fields: type(ConnectorSourceFieldSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getConnectorsIdConnectorSourcesIdSource: oc
    .route({
      method: 'GET',
      path: '/connectors/{id_connector}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get the connector source',
      successDescription: 'Successful GET on ConnectorSource resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSourceSchema),
  putConnectorsIdConnectorSourcesIdSource: oc
    .route({
      method: 'PUT',
      path: '/connectors/{id_connector}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Edit the provided connector source',
      successDescription: 'Successful PUT on ConnectorSource resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSourceSchema),
  getIncidents: oc
    .route({
      method: 'GET',
      path: '/incidents',
      tags: ['Timeline'],
      summary: 'Get incidents logs.',
      description:
        'By default, provide all incidents. Results are paginated. Some filters can be set via query parameters.<br><br>',
      successDescription: 'standard HTTP response',
    })
    .input(
      type({
        'state?': type('string'),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'weboob_id?': type('string'),
        'start_date?': type('string'),
        'end_date?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getInvoicing: oc
    .route({
      method: 'GET',
      path: '/invoicing',
      tags: ['Banks'],
      summary: 'Get invoicing data for a given period (default is the current month).',
      description:
        'You can get all the invoicing data or just specific ones by using the available parameters.<br><br>If no parameters are specified, no invoicing data is returned.<br><br>',
      successDescription: 'standard HTTP response',
    })
    .input(
      type({
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'users_synced?': type('string'),
        'users_bank?': type('string'),
        'users_bill?': type('string'),
        'accounts_synced?': type('string'),
        'subscriptions_synced?': type('string'),
        'connections_synced?': type('string'),
        'connections_account?': type('string'),
        'transfers_synced?': type('string'),
        'payments_synced?': type('string'),
        'all?': type('string'),
        'detail?': type('string'),
      }),
    ),
  getLogs: oc
    .route({
      method: 'GET',
      path: '/logs',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      successDescription: 'connectionlogs',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': type('string'),
        'id_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_connection?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_connector?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'connector_uuid?': type('string'),
        'error?': type('string'),
        'id_source?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectionlogs: type(ConnectionLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getMonitoring: oc
    .route({
      method: 'GET',
      path: '/monitoring',
      tags: ['Administration'],
      summary: 'get performances stats on this instance',
      successDescription: 'standard HTTP response',
    })
    .input(
      type({
        'period?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getProviders: oc
    .route({
      method: 'GET',
      path: '/providers',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connectors',
      successDescription: 'providers',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        providers: type(ConnectorSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getProvidersIdConnectorConnections: oc
    .route({
      method: 'GET',
      path: '/providers/{id_connector}/connections',
      tags: ['Banks', 'Connections'],
      summary: "Get a random subset of provider's id_connection",
      description: 'By default, it selects a set of 3 connections.<br><br>',
      successDescription: 'connections',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'range?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getProvidersIdConnectorLogos: oc
    .route({
      method: 'GET',
      path: '/providers/{id_connector}/logos',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getProvidersIdConnectorLogosMain: oc
    .route({
      method: 'GET',
      path: '/providers/{id_connector}/logos/main',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getProvidersIdConnectorLogosThumbnail: oc
    .route({
      method: 'GET',
      path: '/providers/{id_connector}/logos/thumbnail',
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      successDescription: 'connectorlogos',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getProvidersIdConnectorSources: oc
    .route({
      method: 'GET',
      path: '/providers/{id_connector}/sources',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connector sources',
      successDescription: 'sources',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        sources: type(ConnectorSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getProvidersIdConnectorSourcesIdConnectorSourceFields: oc
    .route({
      method: 'GET',
      path: '/providers/{id_connector}/sources/{id_connector_source}/fields',
      tags: ['Connections', 'Banks'],
      summary: 'Get fields specific to a domain and a source',
      successDescription: 'source_fields',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_connector_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        source_fields: type(ConnectorSourceFieldSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getProvidersIdConnectorSourcesIdSource: oc
    .route({
      method: 'GET',
      path: '/providers/{id_connector}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get the connector source',
      successDescription: 'Successful GET on ConnectorSource resource',
    })
    .input(
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSourceSchema),
  getProvidersIdProvider: oc
    .route({
      method: 'GET',
      path: '/providers/{id_provider}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get a connector',
      successDescription: 'Successful GET on Connector resource',
    })
    .input(
      type({
        id_provider: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectorSchema),
  getPsd2Registrations: oc
    .route({
      method: 'GET',
      path: '/psd2-registrations',
      tags: ['Banks'],
      summary: 'Get details on all psd2 registrations',
      successDescription: 'psd2registrations',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        psd2registrations: type(Psd2RegistrationSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getPsd2RegistrationsIdPsd2Registration: oc
    .route({
      method: 'GET',
      path: '/psd2-registrations/{id_psd2-registration}',
      tags: ['Banks'],
      summary: 'Get details for a given psd2 registration',
      successDescription: 'Successful GET on Psd2Registration resource',
    })
    .input(
      type({
        'id_psd2-registration': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(Psd2RegistrationSchema),
  getPsd2RegistrationsIdPsd2registrationLogs: oc
    .route({
      method: 'GET',
      path: '/psd2-registrations/{id_psd2registration}/logs',
      tags: ['Banks'],
      summary: 'Get psd2 registration logs.',
      description:
        'Get logs of psd2 registration. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      successDescription: 'psd2registrationlogs',
    })
    .input(
      type({
        id_psd2registration: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        psd2registrationlogs: type(Psd2RegistrationLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getPublickey: oc.route({
    method: 'GET',
    path: '/publickey',
    tags: ['Administration'],
    summary: 'Get public encryption key of the API.',
    successDescription: 'standard HTTP response',
  }),
  postTestSync: oc.route({
    method: 'POST',
    path: '/test/sync',
    tags: ['Administration'],
    summary: 'Test synchronization on a random connection.',
    description: 'It can be used to test receiving data on your webhooks.<br><br>',
    successDescription: 'standard HTTP response',
  }),
  postTestWebhooks: oc.route({
    method: 'POST',
    path: '/test/webhooks',
    tags: ['Administration'],
    summary: 'Test synchronization on a random connection.',
    description: 'It can be used to test receiving data on your webhooks.<br><br>',
    successDescription: 'standard HTTP response',
  }),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users management'],
      summary: 'Get users',
      successDescription: 'users',
    })
    .input(type({ 'search?': type('string'), 'expand?': type('string') }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        users: type(UserSchema).array(),
      }),
    ),
  getUsersIdUser: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}',
      tags: ['Users management', 'PFM', 'Authentication'],
      summary: 'Get a user',
      successDescription: 'Successful GET on User resource',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(UserSchema),
  deleteUsersIdUser: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}',
      tags: ['Authentication', 'Users management'],
      summary: 'Delete the user',
      description: 'This endpoint deletes the user.<br><br>',
      successDescription: 'Successful DELETE on User resource',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(UserSchema),
  getUsersIdUserAccountTypes: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/account_types',
      tags: ['Banks'],
      summary: 'Get account types',
      successDescription: 'accounttypes',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(
      type({
        accounttypes: type(AccountTypeSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserAccountTypesIdAccountType: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/account_types/{id_account_type}',
      tags: ['Banks'],
      summary: 'Get an account type',
      successDescription: 'Successful GET on AccountType resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_account_type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AccountTypeSchema),
  getUsersIdUserAccountsIdAccountCategories: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/accounts/{id_account}/categories',
      tags: ['Banks'],
      summary: 'Get the category',
      description: "Ressource to get categories for the user's transactions<br><br>",
      successDescription: 'standard HTTP response',
    })
    .input(
      type({
        id_user: type('string'),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersIdUserAccountsIdAccountTransactionsclusters: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/accounts/{id_account}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      successDescription: 'transactionsclusters',
    })
    .input(
      type({
        id_user: type('string'),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    ),
  postUsersIdUserAccountsIdAccountTransactionsclusters: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/accounts/{id_account}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Create clustered transaction',
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      successDescription: 'Successful POST on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
      tags: ['Banks'],
      summary: 'Edit a clustered transaction',
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      successDescription: 'Successful PUT on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
      tags: ['Banks'],
      summary: 'Delete a clustered transaction',
      successDescription: 'Successful DELETE on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  getUsersIdUserAlerts: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/alerts',
      tags: ['Banks'],
      summary: 'Get alerts',
      successDescription: 'alerts',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(
      type({
        alerts: type(AlertSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserCategories: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/categories',
      tags: ['Banks'],
      summary: 'Get the category',
      description: "Ressource to get categories for the user's transactions<br><br>",
      successDescription: 'standard HTTP response',
    })
    .input(type({ id_user: type('string') })),
  getUsersIdUserCategoriesFull: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/categories/full',
      tags: ['Banks'],
      summary: 'Get the category',
      description: 'Ressource to get categories<br><br>',
      successDescription: 'categorys',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(
      type({
        categorys: type(CategorySchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postUsersIdUserCategoriesFull: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/categories/full',
      tags: ['Banks'],
      summary: 'Create a new transaction category',
      successDescription: 'Successful POST on Category resource',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(CategorySchema),
  putUsersIdUserCategoriesFullIdFull: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/categories/full/{id_full}',
      tags: ['Banks'],
      summary: 'Modify a user-created category',
      successDescription: 'Successful PUT on Category resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_full: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(CategorySchema),
  deleteUsersIdUserCategoriesFullIdFull: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/categories/full/{id_full}',
      tags: ['Banks'],
      summary: 'Delete a user-created transaction category',
      successDescription: 'Successful DELETE on Category resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_full: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(CategorySchema),
  getUsersIdUserConfig: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/config',
      tags: ['Users management'],
      summary: 'Get configuration of a user.',
      description: '<br><br>',
    })
    .input(type({ id_user: type('string') }))
    .output(type({ 'biapi.last_push': 'unknown' })),
  postUsersIdUserConfig: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/config',
      tags: ['Users management'],
      summary:
        "Change configuration of a user. modifications on keys prefixed by 'biapi.' (except callback_url) are ignored",
      successDescription: 'standard HTTP response',
    })
    .input(type({ id_user: type('string') })),
  deleteUsersIdUserConfig: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/config',
      tags: ['Users management'],
      summary:
        "Delete the given user configurations. deletions on keys prefixed by 'biapi.' (except callback_url) are ignored",
      description: '- keys (string): list of coma separated keys to be deleted.<br><br>',
      successDescription: 'standard HTTP response',
    })
    .input(type({ id_user: type('string') })),
  getUsersIdUserConnections: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connections',
      successDescription: 'connections',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postUsersIdUserConnections: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/connections',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Add a new connection.',
      description:
        'Create a new connection to a given bank or provider. You have to give all needed parameters (use /banks/ID/fields or /providers/ID/fields to get them).<br><br>',
      successDescription: 'Successful POST on Connection resource',
    })
    .input(type({ id_user: type('string'), 'source?': type('string'), 'expand?': type('string') }))
    .output(ConnectionSchema),
  deleteUsersIdUserConnections: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Delete all connections',
      successDescription: 'Successful DELETE on Connection resource',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(ConnectionSchema),
  postUsersIdUserConnectionsIdConnection: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/connections/{id_connection}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Update a connection.',
      description:
        'Give new parameters to change on the configuration of this connection (for example "password").<br><br>It tests connection to website, and if it fails, a 400 response is given with the error code "wrongpass" or "websiteUnavailable".<br><br>You can also supply meta-parameters on connection, like \'active\' or \'expire\'.<br><br>It\'s possible to execute the update/synchronization in the background with a query parameter. If done in background this endpoint will respond with data that is not yet updated. To obtain updated data, polling is required as the the data will be filled in the background.<br><br>',
      successDescription: 'Successful POST on Connection resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'psu_requested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh_psd2_auth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSchema),
  putUsersIdUserConnectionsIdConnection: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/connections/{id_connection}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Force synchronisation of a connection.',
      description:
        'We suggest to pass parameter expand=accounts[transactions] to get all *new* and *updated* transactions.<br><br>',
      successDescription: 'Successful PUT on Connection resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'last_update?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'psu_requested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSchema),
  deleteUsersIdUserConnectionsIdConnection: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections/{id_connection}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Delete a connection.',
      description:
        'This endpoint deletes a connection and all related accounts and transactions.<br><br>',
      successDescription: 'Successful DELETE on Connection resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSchema),
  getUsersIdUserConnectionsIdConnectionAccounts: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts',
      tags: ['Banks'],
      summary: 'Get accounts list.',
      successDescription: 'accounts',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        accounts: type(AccountSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postUsersIdUserConnectionsIdConnectionAccounts: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/connections/{id_connection}/accounts',
      tags: ['Banks'],
      summary: 'Create an account',
      description: 'This endpoint creates an account related to a connection or not.<br><br>',
      successDescription: 'Successful POST on Account resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AccountSchema),
  putUsersIdUserConnectionsIdConnectionAccounts: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/connections/{id_connection}/accounts',
      tags: ['Banks'],
      summary: 'Update many accounts at once',
      successDescription: 'Successful PUT on Account resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AccountSchema),
  deleteUsersIdUserConnectionsIdConnectionAccounts: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections/{id_connection}/accounts',
      tags: ['Banks'],
      summary: 'Delete all accounts',
      successDescription: 'Successful DELETE on Account resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AccountSchema),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccount: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}',
      tags: ['Banks'],
      summary: 'Update an account',
      description: 'It updates a specific account<br><br>',
      successDescription: 'Successful PUT on Account resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AccountSchema),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccount: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}',
      tags: ['Banks'],
      summary: 'Delete an account.',
      description: 'It deletes a specific account.<br><br>',
      successDescription: 'Successful DELETE on Account resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AccountSchema),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/categories',
      tags: ['Banks'],
      summary: 'Get the category',
      description: "Ressource to get categories for the user's transactions<br><br>",
      successDescription: 'standard HTTP response',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/delta',
      tags: ['Banks'],
      summary: 'Get deltas of accounts',
      description:
        'Get account delta between sums of transactions and difference of account balance for the given period.<br><br>',
      successDescription: 'standard HTTP response',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': type('string'),
      }),
    ),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/logs',
      tags: ['Banks'],
      summary: 'Get accounts logs.',
      description:
        'Get logs of account. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      successDescription: 'accountlogs',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        accountlogs: type(AccountLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountSources: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/sources',
      tags: ['Banks'],
      summary: 'Get account sources',
      successDescription: 'sources',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        sources: type(ConnectionSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions',
      tags: ['Banks'],
      summary: 'Get transactions',
      description:
        'Get list of transactions.<br><br>By default, it selects transactions for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      successDescription: 'transactions',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'income?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_update?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'wording?': type('string'),
        'min_value?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'max_value?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'search?': type('string'),
        'value?': type('string'),
        'id_category?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactions: type(TransactionSchema).array(),
      }),
    ),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions',
      tags: ['Banks'],
      summary: 'Create transactions',
      description:
        'Create transactions for the supplied account or the account whose id is given with form parameters. It requires an array of transaction dictionaries.<br><br><br><br>',
      successDescription: 'Successful POST on Transaction resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionSchema),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions',
      tags: ['Banks'],
      summary: 'Delete transactions',
      successDescription: 'Successful DELETE on Transaction resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionSchema),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransaction: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}',
      tags: ['Banks'],
      summary: 'Edit a transaction meta-data',
      successDescription: 'Successful PUT on Transaction resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionSchema),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations',
      tags: ['Banks'],
      summary: 'List all arbitrary key-value pairs on a transaction',
      successDescription: 'transactioninformations',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactioninformations: type(TransactionInformationSchema).array(),
      }),
    ),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations',
      tags: ['Banks'],
      summary: 'Add or edit transaction arbitrary key-value pairs',
      successDescription: 'Successful PUT on TransactionInformation resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionInformationSchema),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations',
      tags: ['Banks'],
      summary: 'Delete all arbitrary key-value pairs of a transaction',
      successDescription: 'Successful DELETE on TransactionInformation resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionInformationSchema),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    oc
      .route({
        method: 'GET',
        path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations/{id_information}',
        tags: ['Banks'],
        summary: 'Get a particular arbitrary key-value pair on a transaction',
        successDescription: 'Successful GET on TransactionInformation resource',
      })
      .input(
        type({
          id_user: type('string'),
          id_connection: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_account: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_transaction: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_information: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'expand?': type('string'),
        }),
      )
      .output(TransactionInformationSchema),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    oc
      .route({
        method: 'DELETE',
        path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations/{id_information}',
        tags: ['Banks'],
        summary: 'Delete a particular key-value pair on a transaction.',
        successDescription: 'Successful DELETE on TransactionInformation resource',
      })
      .input(
        type({
          id_user: type('string'),
          id_connection: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_account: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_transaction: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_information: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'expand?': type('string'),
        }),
      )
      .output(TransactionInformationSchema),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      successDescription: 'transactionsclusters',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    ),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Create clustered transaction',
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      successDescription: 'Successful POST on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    oc
      .route({
        method: 'PUT',
        path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
        tags: ['Banks'],
        summary: 'Edit a clustered transaction',
        description:
          'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
        successDescription: 'Successful PUT on TransactionsCluster resource',
      })
      .input(
        type({
          id_user: type('string'),
          id_connection: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_account: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_transactionscluster: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'expand?': type('string'),
        }),
      )
      .output(TransactionsClusterSchema),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    oc
      .route({
        method: 'DELETE',
        path: '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
        tags: ['Banks'],
        summary: 'Delete a clustered transaction',
        successDescription: 'Successful DELETE on TransactionsCluster resource',
      })
      .input(
        type({
          id_user: type('string'),
          id_connection: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_account: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          id_transactionscluster: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'expand?': type('string'),
        }),
      )
      .output(TransactionsClusterSchema),
  getUsersIdUserConnectionsIdConnectionInformations: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/informations',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection additionnal informations',
      description: '<br><br>',
      successDescription: 'connections',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserConnectionsIdConnectionLogs: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/logs',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      successDescription: 'connectionlogs',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': type('string'),
        'id_connector?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'connector_uuid?': type('string'),
        'error?': type('string'),
        'id_source?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectionlogs: type(ConnectionLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserConnectionsIdConnectionSources: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/sources',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection sources',
      successDescription: 'sources',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        sources: type(ConnectionSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postUsersIdUserConnectionsIdConnectionSourcesIdSource: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/connections/{id_connection}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: '"',
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      successDescription: 'Successful POST on ConnectionSource resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSourceSchema),
  putUsersIdUserConnectionsIdConnectionSourcesIdSource: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/connections/{id_connection}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Update connection source',
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      successDescription: 'Successful PUT on ConnectionSource resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSourceSchema),
  deleteUsersIdUserConnectionsIdConnectionSourcesIdSource: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections/{id_connection}/sources/{id_source}',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Disable a connection source',
      description:
        'This will make it so the specified source will not be synchronized anymore.<br><br>',
      successDescription: 'Successful DELETE on ConnectionSource resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ConnectionSourceSchema),
  getUsersIdUserConnectionsIdConnectionTransactionsclusters: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections/{id_connection}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      successDescription: 'transactionsclusters',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    ),
  postUsersIdUserConnectionsIdConnectionTransactionsclusters: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/connections/{id_connection}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Create clustered transaction',
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      successDescription: 'Successful POST on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/connections/{id_connection}/transactionsclusters/{id_transactionscluster}',
      tags: ['Banks'],
      summary: 'Edit a clustered transaction',
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      successDescription: 'Successful PUT on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections/{id_connection}/transactionsclusters/{id_transactionscluster}',
      tags: ['Banks'],
      summary: 'Delete a clustered transaction',
      successDescription: 'Successful DELETE on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  getUsersIdUserForecast: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/forecast',
      tags: ['Banks', 'PFM'],
      summary: 'Get forecast',
      successDescription: 'standard HTTP response',
    })
    .input(type({ id_user: type('string') })),
  getUsersIdUserLogs: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/logs',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      successDescription: 'connectionlogs',
    })
    .input(
      type({
        id_user: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': type('string'),
        'id_connection?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_connector?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'connector_uuid?': type('string'),
        'error?': type('string'),
        'id_source?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        connectionlogs: type(ConnectionLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserProfiles: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/profiles',
      tags: ['Users management', 'PFM'],
      summary: 'Get profiles',
      successDescription: 'profiles',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(
      type({
        profiles: type(ProfileSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  getUsersIdUserProfilesMain: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/profiles/main',
      tags: ['Users management', 'PFM'],
      summary: 'Get the main profile',
      successDescription: 'Successful GET on Profile resource',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(ProfileSchema),
  getUsersIdUserProfilesIdProfile: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/profiles/{id_profile}',
      tags: ['Users management', 'PFM'],
      summary: 'Get a profile',
      successDescription: 'Successful GET on Profile resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_profile: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(ProfileSchema),
  postUsersIdUserToken: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/token',
      tags: ['Users management', 'Authentication'],
      summary: 'Create a token',
      description: 'Create an access_token for this user and get it.<br><br>',
    })
    .input(type({ id_user: type('string') }))
    .output(type({ token: 'unknown' })),
  getUsersIdUserTransactionsclusters: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      successDescription: 'transactionsclusters',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    ),
  postUsersIdUserTransactionsclusters: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Create clustered transaction',
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      successDescription: 'Successful POST on TransactionsCluster resource',
    })
    .input(type({ id_user: type('string'), 'expand?': type('string') }))
    .output(TransactionsClusterSchema),
  putUsersIdUserTransactionsclustersIdTransactionscluster: oc
    .route({
      method: 'PUT',
      path: '/users/{id_user}/transactionsclusters/{id_transactionscluster}',
      tags: ['Banks'],
      summary: 'Edit a clustered transaction',
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      successDescription: 'Successful PUT on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  deleteUsersIdUserTransactionsclustersIdTransactionscluster: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/transactionsclusters/{id_transactionscluster}',
      tags: ['Banks'],
      summary: 'Delete a clustered transaction',
      successDescription: 'Successful DELETE on TransactionsCluster resource',
    })
    .input(
      type({
        id_user: type('string'),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(TransactionsClusterSchema),
  getWebauth: oc.route({
    method: 'GET',
    path: '/webauth',
    tags: ['Authentication', 'Transfer'],
    summary: 'First step to establish an oAuth2 connection.',
    description:
      'The route encapsulate 2 functionalities: 1. Create or update a connection through oAuth2 session.<br><br>2. Execute a transfer through OAuth2 session.',
    successDescription: 'standard HTTP response',
  }),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Administration'],
      summary: 'Get webhooks',
      successDescription: 'webhooks',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        webhooks: type(WebhookSchema).array(),
      }),
    ),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Administration'],
      summary: 'Adds a new webhook',
      successDescription: 'Successful POST on Webhook resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(WebhookSchema),
  deleteWebhooks: oc
    .route({
      method: 'DELETE',
      path: '/webhooks',
      tags: ['Administration'],
      summary: 'Deletes all webhooks',
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      successDescription: 'Successful DELETE on Webhook resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(WebhookSchema),
  getWebhooksAuth: oc
    .route({
      method: 'GET',
      path: '/webhooks/auth',
      tags: ['Administration'],
      summary: 'Get webhooks authentication types',
      successDescription: 'authproviders',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type({
        authproviders: type(AuthProviderSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    ),
  postWebhooksAuth: oc
    .route({
      method: 'POST',
      path: '/webhooks/auth',
      tags: ['Administration'],
      summary: 'Adds a new webhook authentication type',
      successDescription: 'Successful POST on AuthProvider resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(AuthProviderSchema),
  deleteWebhooksAuth: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/auth',
      tags: ['Administration'],
      summary: 'Deletes all webhook authentication types',
      successDescription: 'Successful DELETE on AuthProvider resource',
    })
    .input(type({ 'expand?': type('string') }))
    .output(AuthProviderSchema),
  postWebhooksAuthIdAuth: oc
    .route({
      method: 'POST',
      path: '/webhooks/auth/{id_auth}',
      tags: ['Administration'],
      summary: 'Updates the webhook authentication type',
      successDescription: 'Successful POST on AuthProvider resource',
    })
    .input(
      type({
        id_auth: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AuthProviderSchema),
  putWebhooksAuthIdAuth: oc
    .route({
      method: 'PUT',
      path: '/webhooks/auth/{id_auth}',
      tags: ['Administration'],
      summary: 'Updates the webhook authentication type',
      successDescription: 'Successful PUT on AuthProvider resource',
    })
    .input(
      type({
        id_auth: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AuthProviderSchema),
  deleteWebhooksAuthIdAuth: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/auth/{id_auth}',
      tags: ['Administration'],
      summary: 'Deletes the webhook authentication type',
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      successDescription: 'Successful DELETE on AuthProvider resource',
    })
    .input(
      type({
        id_auth: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(AuthProviderSchema),
  postWebhooksIdWebhook: oc
    .route({
      method: 'POST',
      path: '/webhooks/{id_webhook}',
      tags: ['Administration'],
      summary: 'Updates a webhook',
      successDescription: 'Successful POST on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  putWebhooksIdWebhook: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{id_webhook}',
      tags: ['Administration'],
      summary: 'Updates a webhook',
      successDescription: 'Successful PUT on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  deleteWebhooksIdWebhook: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id_webhook}',
      tags: ['Administration'],
      summary: 'Deletes a webhook',
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      successDescription: 'Successful DELETE on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  getWebhooksIdWebhookAddToData: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id_webhook}/add_to_data',
      tags: ['Administration'],
      summary:
        'retrieve the list of the value to add in webhooks when sending the requested webhook',
      successDescription: 'webhooks',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        webhooks: type(WebhookSchema).array(),
      }),
    ),
  postWebhooksIdWebhookAddToData: oc
    .route({
      method: 'POST',
      path: '/webhooks/{id_webhook}/add_to_data',
      tags: ['Administration'],
      summary: 'Setup a field to store in user config when calling the endpoint',
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      successDescription: 'Successful POST on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  deleteWebhooksIdWebhookAddToData: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id_webhook}/add_to_data',
      tags: ['Administration'],
      summary: 'delete all entries',
      successDescription: 'Successful DELETE on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  getWebhooksIdWebhookAddToDataKey: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id_webhook}/add_to_data/{key}',
      tags: ['Administration'],
      summary: 'retrieve the value to add in the requested webhook for the requested name',
      successDescription: 'Successful GET on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        key: type('string'),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  postWebhooksIdWebhookAddToDataKey: oc
    .route({
      method: 'POST',
      path: '/webhooks/{id_webhook}/add_to_data/{key}',
      tags: ['Administration'],
      summary: 'upate the requested field to store in user config when calling the endpoint',
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      successDescription: 'Successful POST on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        key: type('string'),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  deleteWebhooksIdWebhookAddToDataKey: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id_webhook}/add_to_data/{key}',
      tags: ['Administration'],
      summary: 'delete the requested entry',
      successDescription: 'Successful DELETE on Webhook resource',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        key: type('string'),
        'expand?': type('string'),
      }),
    )
    .output(WebhookSchema),
  getWebhooksIdWebhookLogs: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id_webhook}/logs',
      tags: ['Administration'],
      summary: 'Get webhooks logs.',
      description:
        'Get logs of the webhooks.<br><br>By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      successDescription: 'webhooklogs',
    })
    .input(
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': type('string'),
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        webhooklogs: type(WebhookLogSchema).array(),
      }),
    ),
}
