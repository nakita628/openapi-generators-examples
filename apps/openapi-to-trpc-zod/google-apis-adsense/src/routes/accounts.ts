import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  AccountsSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  AdsenseReportsGenerateResponseSchema,
  AlertsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  PaymentsSchema,
  SavedAdStyleSchema,
  SavedAdStylesSchema,
  SavedReportsSchema,
  UrlChannelsSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        tree: z.boolean().exactOptional(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclients: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AdClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdcode: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        tagPartner: z.string().exactOptional(),
      }),
    )
    .output(AdCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        includeInactive: z.boolean().exactOptional(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        adUnitId: z.string(),
      }),
    )
    .output(AdUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        adUnitId: z.string(),
      }),
    )
    .output(AdCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        adUnitId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(CustomChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdCustomchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(CustomChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        customChannelId: z.string(),
      }),
    )
    .output(CustomChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        customChannelId: z.string(),
        includeInactive: z.boolean().exactOptional(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdUrlchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(UrlChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAlerts: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        locale: z.string().exactOptional(),
      }),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdAlertsAlertId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        alertId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdPayments: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
      }),
    )
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReports: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        startDate: z.string(),
        endDate: z.string(),
        currency: z.string().exactOptional(),
        dimension: z.array(z.string()).exactOptional(),
        filter: z.array(z.string()).exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(50000).exactOptional(),
        metric: z.array(z.string()).exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        startIndex: z.int().min(0).max(5000).exactOptional(),
        useTimezoneReporting: z.boolean().exactOptional(),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReportsSaved: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        maxResults: z.int().min(0).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SavedReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReportsSavedReportId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        savedReportId: z.string(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(50000).exactOptional(),
        startIndex: z.int().min(0).max(5000).exactOptional(),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSavedadstyles: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SavedAdStylesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSavedadstylesSavedAdStyleId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        savedAdStyleId: z.string(),
      }),
    )
    .output(SavedAdStyleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
