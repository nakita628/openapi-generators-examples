import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountLogSchema,
  AccountSchema,
  AccountTypeSchema,
  AlertSchema,
  CategorySchema,
  ConnectionLogSchema,
  ConnectionSchema,
  ConnectionSourceSchema,
  ProfileSchema,
  TransactionInformationSchema,
  TransactionSchema,
  TransactionsClusterSchema,
  UserSchema,
} from '../components'

export const getUsers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUser = os
  .route({
    method: 'GET',
    path: '/users/{id_user}',
    tags: ['Users management', 'PFM', 'Authentication'],
    summary: 'Get a user',
    successDescription: 'Successful GET on User resource',
  })
  .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUser = os
  .route({
    method: 'DELETE',
    path: '/users/{id_user}',
    tags: ['Authentication', 'Users management'],
    summary: 'Delete the user',
    description: 'This endpoint deletes the user.<br><br>',
    successDescription: 'Successful DELETE on User resource',
  })
  .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserAccountTypes = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserAccountTypesIdAccountType = os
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
  .output(AccountTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserAccountsIdAccountCategories = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserAccountsIdAccountTransactionsclusters = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserAccountsIdAccountTransactionsclusters = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserAlerts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserCategories = os
  .route({
    method: 'GET',
    path: '/users/{id_user}/categories',
    tags: ['Banks'],
    summary: 'Get the category',
    description: "Ressource to get categories for the user's transactions<br><br>",
    successDescription: 'standard HTTP response',
  })
  .input(v.object({ id_user: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserCategoriesFull = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserCategoriesFull = os
  .route({
    method: 'POST',
    path: '/users/{id_user}/categories/full',
    tags: ['Banks'],
    summary: 'Create a new transaction category',
    successDescription: 'Successful POST on Category resource',
  })
  .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
  .output(CategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserCategoriesFullIdFull = os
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
  .output(CategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserCategoriesFullIdFull = os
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
  .output(CategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConfig = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConfig = os
  .route({
    method: 'POST',
    path: '/users/{id_user}/config',
    tags: ['Users management'],
    summary:
      "Change configuration of a user. modifications on keys prefixed by 'biapi.' (except callback_url) are ignored",
    successDescription: 'standard HTTP response',
  })
  .input(v.object({ id_user: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConfig = os
  .route({
    method: 'DELETE',
    path: '/users/{id_user}/config',
    tags: ['Users management'],
    summary:
      "Delete the given user configurations. deletions on keys prefixed by 'biapi.' (except callback_url) are ignored",
    description: '- keys (string): list of coma separated keys to be deleted.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .input(v.object({ id_user: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnections = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConnections = os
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
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnections = os
  .route({
    method: 'DELETE',
    path: '/users/{id_user}/connections',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Delete all connections',
    successDescription: 'Successful DELETE on Connection resource',
  })
  .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConnectionsIdConnection = os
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
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnection = os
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
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnection = os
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
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccounts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConnectionsIdConnectionAccounts = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnectionAccounts = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionAccounts = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccount = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccount = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountSources = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions = os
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
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions = os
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
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransaction = os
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
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations =
  os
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
    .output(TransactionInformationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations =
  os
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
    .output(TransactionInformationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation =
  os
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
    .output(TransactionInformationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation =
  os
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
    .output(TransactionInformationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster =
  os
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
    .output(TransactionsClusterSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster =
  os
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
    .output(TransactionsClusterSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionInformations = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionLogs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionSources = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConnectionsIdConnectionSourcesIdSource = os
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
  .output(ConnectionSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnectionSourcesIdSource = os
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
  .output(ConnectionSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionSourcesIdSource = os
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
  .output(ConnectionSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnectionsIdConnectionTransactionsclusters = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserConnectionsIdConnectionTransactionsclusters = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserForecast = os
  .route({
    method: 'GET',
    path: '/users/{id_user}/forecast',
    tags: ['Banks', 'PFM'],
    summary: 'Get forecast',
    successDescription: 'standard HTTP response',
  })
  .input(v.object({ id_user: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserLogs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserProfiles = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserProfilesMain = os
  .route({
    method: 'GET',
    path: '/users/{id_user}/profiles/main',
    tags: ['Users management', 'PFM'],
    summary: 'Get the main profile',
    successDescription: 'Successful GET on Profile resource',
  })
  .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserProfilesIdProfile = os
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
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserToken = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserTransactionsclusters = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUserTransactionsclusters = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdUserTransactionsclustersIdTransactionscluster = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdUserTransactionsclustersIdTransactionscluster = os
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
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
