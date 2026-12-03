import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ search: z.string().exactOptional(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        users: z.array(UserSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUser: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUser: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypes: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        accounttypes: z.array(AccountTypeSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypesIdAccountType: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_account_type: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(AccountTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountCategories: t.procedure
    .input(z.object({ id_user: z.string(), id_account: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      z.object({ id_user: z.string(), id_account: z.int(), expand: z.string().exactOptional() }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      z.object({ id_user: z.string(), id_account: z.int(), expand: z.string().exactOptional() }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_account: z.int(),
        id_transactionscluster: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_account: z.int(),
        id_transactionscluster: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAlerts: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        alerts: z.array(AlertSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserCategories: t.procedure.input(z.object({ id_user: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserCategoriesFull: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        categorys: z.array(CategorySchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserCategoriesFull: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserCategoriesFullIdFull: t.procedure
    .input(z.object({ id_user: z.string(), id_full: z.int(), expand: z.string().exactOptional() }))
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserCategoriesFullIdFull: t.procedure
    .input(z.object({ id_user: z.string(), id_full: z.int(), expand: z.string().exactOptional() }))
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConfig: t.procedure
    .input(z.object({ id_user: z.string() }))
    .output(z.looseObject({}).refine((val) => ['biapi.last_push'].every((key) => key in val)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConfig: t.procedure.input(z.object({ id_user: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersIdUserConfig: t.procedure.input(z.object({ id_user: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserConnections: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnections: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        source: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnections: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        last_update: z.iso.datetime({ offset: true }).exactOptional(),
        background: z.boolean().exactOptional(),
        psu_requested: z.boolean().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        background: z.boolean().exactOptional(),
        psu_requested: z.boolean().exactOptional(),
        refresh_psd2_auth: z.boolean().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(
      z.object({
        accounts: z.array(AccountSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories: t.procedure
    .input(z.object({ id_user: z.string(), id_connection: z.int(), id_account: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountSources: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sources: z.array(ConnectionSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        income: z.boolean().exactOptional(),
        deleted: z.boolean().exactOptional(),
        all: z.boolean().exactOptional(),
        last_update: z.iso.datetime({ offset: true }).exactOptional(),
        wording: z.string().exactOptional(),
        min_value: z.float32().exactOptional(),
        max_value: z.float32().exactOptional(),
        search: z.string().exactOptional(),
        value: z.string().exactOptional(),
        id_category: z.int().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactions: z.array(TransactionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransaction: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        id_transaction: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        z.object({
          id_user: z.string(),
          id_connection: z.int(),
          id_account: z.int(),
          id_transaction: z.int(),
          expand: z.string().exactOptional(),
        }),
      )
      .output(
        z.object({
          total: z.number().meta({ description: 'total number of results' }).exactOptional(),
          transactioninformations: z.array(TransactionInformationSchema),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        z.object({
          id_user: z.string(),
          id_connection: z.int(),
          id_account: z.int(),
          id_transaction: z.int(),
          expand: z.string().exactOptional(),
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        z.object({
          id_user: z.string(),
          id_connection: z.int(),
          id_account: z.int(),
          id_transaction: z.int(),
          expand: z.string().exactOptional(),
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        z.object({
          id_user: z.string(),
          id_connection: z.int(),
          id_account: z.int(),
          id_transaction: z.int(),
          id_information: z.int(),
          expand: z.string().exactOptional(),
        }),
      )
      .output(TransactionInformationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        z.object({
          id_user: z.string(),
          id_connection: z.int(),
          id_account: z.int(),
          id_transaction: z.int(),
          id_information: z.int(),
          expand: z.string().exactOptional(),
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_account: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        z.object({
          id_user: z.string(),
          id_connection: z.int(),
          id_account: z.int(),
          id_transactionscluster: z.int(),
          expand: z.string().exactOptional(),
        }),
      )
      .output(TransactionsClusterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        z.object({
          id_user: z.string(),
          id_connection: z.int(),
          id_account: z.int(),
          id_transactionscluster: z.int(),
          expand: z.string().exactOptional(),
        }),
      )
      .output(TransactionsClusterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionInformations: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionLogs: t.procedure
    .input(
      z.object({
        id_user: z.int(),
        id_connection: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_connector: z.int().exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z.int().exactOptional(),
        id_max: z.int().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionSources: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(
      z.object({
        sources: z.array(ConnectionSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_source: z.int(),
        background: z.boolean().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_source: z.int(),
        background: z.boolean().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_source: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(
      z.object({ id_user: z.string(), id_connection: z.int(), expand: z.string().exactOptional() }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_transactionscluster: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_connection: z.int(),
        id_transactionscluster: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserForecast: t.procedure.input(z.object({ id_user: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserLogs: t.procedure
    .input(
      z.object({
        id_user: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_connection: z.int().exactOptional(),
        id_connector: z.int().exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z.int().exactOptional(),
        id_max: z.int().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfiles: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        profiles: z.array(ProfileSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesMain: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesIdProfile: t.procedure
    .input(
      z.object({ id_user: z.string(), id_profile: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserToken: t.procedure
    .input(z.object({ id_user: z.string() }))
    .output(z.looseObject({}).refine((val) => ['token'].every((key) => key in val)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserTransactionsclusters: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        transactionsclusters: z.array(TransactionsClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserTransactionsclusters: t.procedure
    .input(z.object({ id_user: z.string(), expand: z.string().exactOptional() }))
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_transactionscluster: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      z.object({
        id_user: z.string(),
        id_transactionscluster: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
