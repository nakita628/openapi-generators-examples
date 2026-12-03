import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'search?': type('string'), 'expand?': type('string') }))
  .output(
    type({
      'total?': type('number').describe('total number of results'),
      users: type(UserSchema).array(),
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
  .output(
    type({
      accounttypes: type(AccountTypeSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_user: type('string'),
      id_account_type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id_user: type('string'),
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
  .output(
    type({
      alerts: type(AlertSchema).array(),
      'total?': type('number').describe('total number of results'),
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
  .input(type({ id_user: type('string') }))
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
  .output(
    type({
      categorys: type(CategorySchema).array(),
      'total?': type('number').describe('total number of results'),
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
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
    type({
      id_user: type('string'),
      id_full: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_full: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
  .input(type({ id_user: type('string') }))
  .output(type({ 'biapi.last_push': 'unknown' }))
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
  .input(type({ id_user: type('string') }))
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
  .input(type({ id_user: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserConnections = os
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
  .input(type({ id_user: type('string'), 'source?': type('string'), 'expand?': type('string') }))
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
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
    type({
      id_user: type('string'),
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id_user: type('string'),
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'last_update?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'psu_requested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('string'),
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
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
  .input(type({ id_user: type('string') }))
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
  .output(
    type({
      profiles: type(ProfileSchema).array(),
      'total?': type('number').describe('total number of results'),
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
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
    type({
      id_user: type('string'),
      id_profile: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
  .input(type({ id_user: type('string') }))
  .output(type({ token: 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdUserTransactionsclusters = os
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
  .input(type({ id_user: type('string'), 'expand?': type('string') }))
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
    type({
      id_user: type('string'),
      id_transactionscluster: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_user: type('string'),
      id_transactionscluster: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(TransactionsClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
