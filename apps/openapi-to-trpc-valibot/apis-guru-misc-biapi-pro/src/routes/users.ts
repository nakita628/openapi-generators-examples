import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(v.partial(v.object({ search: v.string(), expand: v.string() })))
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        users: v.array(UserSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUser: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUser: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypes: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        accounttypes: v.array(AccountTypeSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypesIdAccountType: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_account_type: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(AccountTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountCategories: t.procedure
    .input(v.object({ id_user: v.string(), id_account: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_account: v.pipe(v.number(), v.integer()),
        id_transactionscluster: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_account: v.pipe(v.number(), v.integer()),
        id_transactionscluster: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAlerts: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        alerts: v.array(AlertSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserCategories: t.procedure.input(v.object({ id_user: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserCategoriesFull: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        categorys: v.array(CategorySchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserCategoriesFull: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserCategoriesFullIdFull: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_full: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserCategoriesFullIdFull: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_full: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConfig: t.procedure
    .input(v.object({ id_user: v.string() }))
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['biapi.last_push'].every((key) => key in input)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConfig: t.procedure.input(v.object({ id_user: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersIdUserConfig: t.procedure.input(v.object({ id_user: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserConnections: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnections: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        source: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnections: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        last_update: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        background: v.optional(v.boolean()),
        psu_requested: v.optional(v.boolean()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        background: v.optional(v.boolean()),
        psu_requested: v.optional(v.boolean()),
        refresh_psd2_auth: v.optional(v.boolean()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        accounts: v.array(AccountSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountSources: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectionSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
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
        income: v.optional(v.boolean()),
        deleted: v.optional(v.boolean()),
        all: v.optional(v.boolean()),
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        max_value: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        search: v.optional(v.string()),
        value: v.optional(v.string()),
        id_category: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactions: v.array(TransactionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransaction: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        id_transaction: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(v.number(), v.integer()),
          id_account: v.pipe(v.number(), v.integer()),
          id_transaction: v.pipe(v.number(), v.integer()),
          expand: v.optional(v.string()),
        }),
      )
      .output(
        v.object({
          total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
          transactioninformations: v.array(TransactionInformationSchema),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(v.number(), v.integer()),
          id_account: v.pipe(v.number(), v.integer()),
          id_transaction: v.pipe(v.number(), v.integer()),
          expand: v.optional(v.string()),
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(v.number(), v.integer()),
          id_account: v.pipe(v.number(), v.integer()),
          id_transaction: v.pipe(v.number(), v.integer()),
          expand: v.optional(v.string()),
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(v.number(), v.integer()),
          id_account: v.pipe(v.number(), v.integer()),
          id_transaction: v.pipe(v.number(), v.integer()),
          id_information: v.pipe(v.number(), v.integer()),
          expand: v.optional(v.string()),
        }),
      )
      .output(TransactionInformationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(v.number(), v.integer()),
          id_account: v.pipe(v.number(), v.integer()),
          id_transaction: v.pipe(v.number(), v.integer()),
          id_information: v.pipe(v.number(), v.integer()),
          expand: v.optional(v.string()),
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_account: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(v.number(), v.integer()),
          id_account: v.pipe(v.number(), v.integer()),
          id_transactionscluster: v.pipe(v.number(), v.integer()),
          expand: v.optional(v.string()),
        }),
      )
      .output(TransactionsClusterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        v.object({
          id_user: v.string(),
          id_connection: v.pipe(v.number(), v.integer()),
          id_account: v.pipe(v.number(), v.integer()),
          id_transactionscluster: v.pipe(v.number(), v.integer()),
          expand: v.optional(v.string()),
        }),
      )
      .output(TransactionsClusterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionInformations: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionLogs: t.procedure
    .input(
      v.object({
        id_user: v.pipe(v.number(), v.integer()),
        id_connection: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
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
        id_connector: v.optional(v.pipe(v.number(), v.integer())),
        connector_uuid: v.optional(v.string()),
        error: v.optional(v.string()),
        id_source: v.optional(v.pipe(v.number(), v.integer())),
        id_max: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionSources: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sources: v.array(ConnectionSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        background: v.optional(v.boolean()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        background: v.optional(v.boolean()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_transactionscluster: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(v.number(), v.integer()),
        id_transactionscluster: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserForecast: t.procedure.input(v.object({ id_user: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserLogs: t.procedure
    .input(
      v.object({
        id_user: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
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
        id_connection: v.optional(v.pipe(v.number(), v.integer())),
        id_connector: v.optional(v.pipe(v.number(), v.integer())),
        connector_uuid: v.optional(v.string()),
        error: v.optional(v.string()),
        id_source: v.optional(v.pipe(v.number(), v.integer())),
        id_max: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfiles: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        profiles: v.array(ProfileSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesMain: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesIdProfile: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_profile: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserToken: t.procedure
    .input(v.object({ id_user: v.string() }))
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['token'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserTransactionsclusters: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        transactionsclusters: v.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserTransactionsclusters: t.procedure
    .input(v.object({ id_user: v.string(), expand: v.optional(v.string()) }))
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_transactionscluster: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      v.object({
        id_user: v.string(),
        id_transactionscluster: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
