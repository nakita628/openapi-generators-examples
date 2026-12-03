import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        accounttypes: z.array(AccountTypeSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_account_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .output(z.looseObject({}).refine((val) => ['jwt_token', 'payload'].every((key) => key in val))),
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
      z.object({
        auth_token: z
          .string()
          .meta({ description: 'new token created for the new anonymous user' }),
        expires_in: z
          .int()
          .meta({ description: 'duration in seconds of the token validity' })
          .exactOptional(),
        type: z.string().meta({ description: 'type of the token' }),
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
      z.object({
        jwt_token: z.string().meta({ description: 'the jwt token' }),
        payload: z.object({}).meta({ description: 'the payload contained in the jwt token' }),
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
      z.object({
        access_token: z
          .string()
          .meta({ description: 'the access token transformed from the temporary one' }),
        token_type: z.string().meta({ description: 'the access token type' }),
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
      z.object({
        expires_in: z
          .int()
          .meta({ description: 'duration in seconds of the token validity' })
          .exactOptional(),
        scope: z.string().meta({ description: 'the token scope' }),
        token: z.string().meta({ description: 'the requested token' }),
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
      z.object({
        access_token: z
          .string()
          .meta({ description: 'the access token transformed from the temporary one' }),
        token_type: z.string().meta({ description: 'the access token type' }),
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
      z.object({
        access: z
          .string()
          .meta({ description: 'the reusability of a token (standard or single use)' }),
        code: z.string().meta({ description: 'the temporary token' }),
        expires_in: z.int().meta({ description: 'duration in seconds of the token validity' }),
        type: z.object({}).meta({ description: 'the token type' }),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        banks: z.array(ConnectorSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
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
      z.object({
        id_category: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_category: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_bank: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        method: z.string().exactOptional(),
        n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        occurences: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        minutes_without_sync: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sources: z.array(ConnectorSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_connector_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        source_fields: z.array(ConnectorSourceFieldSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        categories: z.array(CategorySchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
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
      z.object({
        id_keyword: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z
        .looseObject({})
        .refine((val) => ['failed', 'total', 'transactions'].every((key) => key in val)),
    ),
  getCertificateType: oc
    .route({
      method: 'GET',
      path: '/certificate/{type}',
      tags: ['Authentication'],
      summary: 'Get the latest certificate of a type',
      successDescription: 'Successful GET on Certificate resource',
    })
    .input(z.object({ type: z.string(), expand: z.string().exactOptional() }))
    .output(CertificateSchema),
  getClients: oc
    .route({
      method: 'GET',
      path: '/clients',
      tags: ['Administration'],
      summary: 'List clients',
      successDescription: 'clients',
    })
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        clients: z.array(ClientSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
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
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ search: z.string().exactOptional() })),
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
      z.object({
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        configlogs: z.array(ConfigLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sources: z.array(ConnectionSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        background: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        background: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectors: z.array(ConnectorSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(ConnectorSchema),
  putConnectors: oc
    .route({
      method: 'PUT',
      path: '/connectors',
      tags: ['Banks'],
      summary: 'Enable/disable several connectors',
      successDescription: 'Successful PUT on Connector resource',
    })
    .input(z.object({ expand: z.string().exactOptional() }))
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_logo: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_logo: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sources: z.array(ConnectorSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_connector_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        source_fields: z.array(ConnectorSourceFieldSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        state: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        weboob_id: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        users_synced: z.string().exactOptional(),
        users_bank: z.string().exactOptional(),
        users_bill: z.string().exactOptional(),
        accounts_synced: z.string().exactOptional(),
        subscriptions_synced: z.string().exactOptional(),
        connections_synced: z.string().exactOptional(),
        connections_account: z.string().exactOptional(),
        transfers_synced: z.string().exactOptional(),
        payments_synced: z.string().exactOptional(),
        all: z.string().exactOptional(),
        detail: z.string().exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        providers: z.array(ConnectorSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        range: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sources: z.array(ConnectorSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_connector_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        source_fields: z.array(ConnectorSourceFieldSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_provider: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        psd2registrations: z.array(Psd2RegistrationSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        'id_psd2-registration': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_psd2registration: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        psd2registrationlogs: z.array(Psd2RegistrationLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ search: z.string().exactOptional(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        users: z.array(UserSchema),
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(UserSchema),
  getUsersIdUserAccountTypes: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/account_types',
      tags: ['Banks'],
      summary: 'Get account types',
      successDescription: 'accounttypes',
    })
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        accounttypes: z.array(AccountTypeSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_account_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        alerts: z.array(AlertSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ id_user: z.string() })),
  getUsersIdUserCategoriesFull: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/categories/full',
      tags: ['Banks'],
      summary: 'Get the category',
      description: 'Ressource to get categories<br><br>',
      successDescription: 'categorys',
    })
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        categorys: z.array(CategorySchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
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
      z.object({
        id_user: z.string(),
        id_full: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_full: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ id_user: z.string() }))
    .output(z.looseObject({}).refine((val) => ['biapi.last_push'].every((key) => key in val))),
  postUsersIdUserConfig: oc
    .route({
      method: 'POST',
      path: '/users/{id_user}/config',
      tags: ['Users management'],
      summary:
        "Change configuration of a user. modifications on keys prefixed by 'biapi.' (except callback_url) are ignored",
      successDescription: 'standard HTTP response',
    })
    .input(z.object({ id_user: z.string() })),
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
    .input(z.object({ id_user: z.string() })),
  getUsersIdUserConnections: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/connections',
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connections',
      successDescription: 'connections',
    })
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        source: z.string().exactOptional(),
        expand: z.string().exactOptional(),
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        background: z.stringbool().exactOptional(),
        psu_requested: z.stringbool().exactOptional(),
        refresh_psd2_auth: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        last_update: z.iso.datetime({ offset: true }).exactOptional(),
        background: z.stringbool().exactOptional(),
        psu_requested: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        accounts: z.array(AccountSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        accountlogs: z.array(AccountLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sources: z.array(ConnectionSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        income: z.stringbool().exactOptional(),
        deleted: z.stringbool().exactOptional(),
        all: z.stringbool().exactOptional(),
        last_update: z.iso.datetime({ offset: true }).exactOptional(),
        wording: z.string().exactOptional(),
        min_value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max_value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        value: z.string().exactOptional(),
        id_category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactions: z.array(TransactionSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactioninformations: z.array(TransactionInformationSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
        z.object({
          id_user: z.string(),
          id_connection: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_account: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_transaction: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_information: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          expand: z.string().exactOptional(),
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
        z.object({
          id_user: z.string(),
          id_connection: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_account: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_transaction: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_information: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
        z.object({
          id_user: z.string(),
          id_connection: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_account: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_transactionscluster: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          expand: z.string().exactOptional(),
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
        z.object({
          id_user: z.string(),
          id_connection: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_account: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          id_transactionscluster: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sources: z.array(ConnectionSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        background: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        background: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ id_user: z.string() })),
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
      z.object({
        id_user: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_connection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        profiles: z.array(ProfileSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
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
      z.object({
        id_user: z.string(),
        id_profile: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ id_user: z.string() }))
    .output(z.looseObject({}).refine((val) => ['token'].every((key) => key in val))),
  getUsersIdUserTransactionsclusters: oc
    .route({
      method: 'GET',
      path: '/users/{id_user}/transactionsclusters',
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      successDescription: 'transactionsclusters',
    })
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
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
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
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
      z.object({
        id_user: z.string(),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        webhooks: z.array(WebhookSchema),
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
    .input(z.object({ expand: z.string().exactOptional() }))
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(WebhookSchema),
  getWebhooksAuth: oc
    .route({
      method: 'GET',
      path: '/webhooks/auth',
      tags: ['Administration'],
      summary: 'Get webhooks authentication types',
      successDescription: 'authproviders',
    })
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        authproviders: z.array(AuthProviderSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(AuthProviderSchema),
  deleteWebhooksAuth: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/auth',
      tags: ['Administration'],
      summary: 'Deletes all webhook authentication types',
      successDescription: 'Successful DELETE on AuthProvider resource',
    })
    .input(z.object({ expand: z.string().exactOptional() }))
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
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        webhooks: z.array(WebhookSchema),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
        expand: z.string().exactOptional(),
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
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        webhooklogs: z.array(WebhookLogSchema),
      }),
    ),
}
