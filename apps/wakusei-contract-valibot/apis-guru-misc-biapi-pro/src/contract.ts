import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        accounttypes: v.array(AccountTypeSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_account_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['jwt_token', 'payload'].every((key) => key in input)),
      ),
    ),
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
      v.object({
        auth_token: v.pipe(
          v.string(),
          v.description('new token created for the new anonymous user'),
        ),
        expires_in: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('duration in seconds of the token validity'),
          ),
        ),
        type: v.pipe(v.string(), v.description('type of the token')),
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
      v.object({
        jwt_token: v.pipe(v.string(), v.description('the jwt token')),
        payload: v.pipe(v.object({}), v.description('the payload contained in the jwt token')),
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
      v.object({
        access_token: v.pipe(
          v.string(),
          v.description('the access token transformed from the temporary one'),
        ),
        token_type: v.pipe(v.string(), v.description('the access token type')),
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
      v.object({
        expires_in: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('duration in seconds of the token validity'),
          ),
        ),
        scope: v.pipe(v.string(), v.description('the token scope')),
        token: v.pipe(v.string(), v.description('the requested token')),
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
      v.object({
        access_token: v.pipe(
          v.string(),
          v.description('the access token transformed from the temporary one'),
        ),
        token_type: v.pipe(v.string(), v.description('the access token type')),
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
      v.object({
        access: v.pipe(
          v.string(),
          v.description('the reusability of a token (standard or single use)'),
        ),
        code: v.pipe(v.string(), v.description('the temporary token')),
        expires_in: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('duration in seconds of the token validity'),
        ),
        type: v.pipe(v.object({}), v.description('the token type')),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        banks: v.array(ConnectorSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ expand: v.optional(v.string()) }))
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
      v.object({
        id_category: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_category: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_bank: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        method: v.optional(v.string()),
        n: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        occurences: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        source: v.optional(v.string()),
        minutes_without_sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectorSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_connector_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        source_fields: v.array(ConnectorSourceFieldSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        categories: v.array(CategorySchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ expand: v.optional(v.string()) }))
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
      v.object({
        id_keyword: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['failed', 'total', 'transactions'].every((key) => key in input)),
      ),
    ),
  getCertificateType: oc
    .route({
      method: 'GET',
      path: '/certificate/{type}',
      tags: ['Authentication'],
      summary: 'Get the latest certificate of a type',
      successDescription: 'Successful GET on Certificate resource',
    })
    .input(v.object({ type: v.string(), expand: v.optional(v.string()) }))
    .output(CertificateSchema),
  getClients: oc
    .route({
      method: 'GET',
      path: '/clients',
      tags: ['Administration'],
      summary: 'List clients',
      successDescription: 'clients',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        clients: v.array(ClientSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ expand: v.optional(v.string()) }))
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ search: v.optional(v.string()) })),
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
      v.object({
        search: v.optional(v.string()),
        type: v.optional(v.string()),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        configlogs: v.array(ConfigLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        period: v.optional(v.string()),
        id_user: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_connector: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        connector_uuid: v.optional(v.string()),
        error: v.optional(v.string()),
        id_source: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectionSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        connectors: v.array(ConnectorSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(ConnectorSchema),
  putConnectors: oc
    .route({
      method: 'PUT',
      path: '/connectors',
      tags: ['Banks'],
      summary: 'Enable/disable several connectors',
      successDescription: 'Successful PUT on Connector resource',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_logo: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_logo: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectorSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_connector_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        source_fields: v.array(ConnectorSourceFieldSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        state: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        weboob_id: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        users_synced: v.optional(v.string()),
        users_bank: v.optional(v.string()),
        users_bill: v.optional(v.string()),
        accounts_synced: v.optional(v.string()),
        subscriptions_synced: v.optional(v.string()),
        connections_synced: v.optional(v.string()),
        connections_account: v.optional(v.string()),
        transfers_synced: v.optional(v.string()),
        payments_synced: v.optional(v.string()),
        all: v.optional(v.string()),
        detail: v.optional(v.string()),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        period: v.optional(v.string()),
        id_user: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_connection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_connector: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        connector_uuid: v.optional(v.string()),
        error: v.optional(v.string()),
        id_source: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        period: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        providers: v.array(ConnectorSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        range: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectorSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_connector_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        source_fields: v.array(ConnectorSourceFieldSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_provider: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        psd2registrations: v.array(Psd2RegistrationSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        'id_psd2-registration': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_psd2registration: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        psd2registrationlogs: v.array(Psd2RegistrationLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ search: v.optional(v.string()), expand: v.optional(v.string()) }))
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        users: v.array(UserSchema),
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
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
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
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(UserSchema),
  getUsersIdUserAccountTypes: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/account_types',
      tags: ['Banks'],
      summary: 'Get account types',
      successDescription: 'accounttypes',
    })
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        accounttypes: v.array(AccountTypeSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_user: v.string(),
        id_account_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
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
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        alerts: v.array(AlertSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ id_user: v.string() })),
  getUsersIdUserCategoriesFull: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/categories/full',
      tags: ['Banks'],
      summary: 'Get the category',
      description: 'Ressource to get categories<br><br>',
      successDescription: 'categorys',
    })
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        categorys: v.array(CategorySchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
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
      v.object({
        id_user: v.string(),
        id_full: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_full: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ id_user: v.string() }))
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['biapi.last_push'].every((key) => key in input)),
      ),
    ),
  postUsersIdUserConfig: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/config',
      tags: ['Users management'],
      summary:
        "Change configuration of a user. modifications on keys prefixed by 'biapi.' (except callback_url) are ignored",
      successDescription: 'standard HTTP response',
    })
    .input(v.object({ id_user: v.string() })),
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
    .input(v.object({ id_user: v.string() })),
  getUsersIdUserConnections: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connections',
      successDescription: 'connections',
    })
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(
      v.object({
        id_user: v.string(),
        source: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSchema),
  deleteUsersIdUserConnections: oc
    .route({
      method: 'DELETE',
      path: '/users/{id_user}/connections',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Delete all connections',
      successDescription: 'Successful DELETE on Connection resource',
    })
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        psu_requested: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh_psd2_auth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        last_update: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        psu_requested: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        accounts: v.array(AccountSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        period: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        accountlogs: v.array(AccountLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectionSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        income: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        last_update: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        wording: v.optional(v.string()),
        min_value: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        max_value: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        search: v.optional(v.string()),
        value: v.optional(v.string()),
        id_category: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactions: v.array(TransactionSchema),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactioninformations: v.array(TransactionInformationSchema),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_account: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_transaction: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_information: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.optional(v.string()),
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
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_account: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_transaction: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_information: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_account: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_transactionscluster: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.optional(v.string()),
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
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_account: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_transactionscluster: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        period: v.optional(v.string()),
        id_connector: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        connector_uuid: v.optional(v.string()),
        error: v.optional(v.string()),
        id_source: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectionSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ id_user: v.string() })),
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
      v.object({
        id_user: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        period: v.optional(v.string()),
        id_connection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_connector: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        connector_uuid: v.optional(v.string()),
        error: v.optional(v.string()),
        id_source: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        profiles: v.array(ProfileSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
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
      v.object({
        id_user: v.string(),
        id_profile: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ id_user: v.string() }))
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['token'].every((key) => key in input)),
      ),
    ),
  getUsersIdUserTransactionsclusters: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      successDescription: 'transactionsclusters',
    })
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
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
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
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
      v.object({
        id_user: v.string(),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_user: v.string(),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        webhooks: v.array(WebhookSchema),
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
    .input(v.object({ expand: v.optional(v.string()) }))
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(WebhookSchema),
  getWebhooksAuth: oc
    .route({
      method: 'GET',
      path: '/webhooks/auth',
      tags: ['Administration'],
      summary: 'Get webhooks authentication types',
      successDescription: 'authproviders',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(
      v.object({
        authproviders: v.array(AuthProviderSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(AuthProviderSchema),
  deleteWebhooksAuth: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/auth',
      tags: ['Administration'],
      summary: 'Deletes all webhook authentication types',
      successDescription: 'Successful DELETE on AuthProvider resource',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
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
      v.object({
        id_auth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_auth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_auth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        webhooks: v.array(WebhookSchema),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        key: v.string(),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        key: v.string(),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        key: v.string(),
        expand: v.optional(v.string()),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_user: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        webhooklogs: v.array(WebhookLogSchema),
      }),
    ),
}
