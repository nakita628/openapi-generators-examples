import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateServiceAccountBodyIsDisabledSchema,
  FormattedApiInstanceConnectionsSchema,
  FormattedApiInstancePluginSchema,
  FormattedApiInstanceReadinessSchema,
  FormattedApiInstanceSchema,
  GetInstancePlugins200ResponseSchema,
  GetInstances200ResponseSchema,
  InstanceUsersResponseSchema,
  NewApiKeyResultSchema,
  PostInstancesRequestSchema,
  ServiceAccountDTOSchema,
  ServiceAccountProfileDTOSchema,
  ServiceAccountSearchResponseSchema,
  TokenDTOSchema,
} from '../components'

const t = initTRPC.create()

export const instancesRouter = t.router({
  getInstances: t.procedure
    .input(
      z.object({
        cluster: z.string().exactOptional(),
        clusterIdIn: z.array(z.int()).exactOptional(),
        cursor: z.int().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        hosted: z.boolean().exactOptional(),
        id: z.string().exactOptional(),
        idIn: z.string().exactOptional(),
        idMin: z.int().exactOptional(),
        includeLabels: z.boolean().exactOptional(),
        includePromCurrentActiveSeries: z.boolean().exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        nameIn: z.string().exactOptional(),
        orderBy: z
          .enum([
            'id',
            'name',
            'version',
            'createdAt',
            'runningVersion',
            'billingActiveUsers',
            'billingGrafanaActiveUsers',
            'billingOnCallActiveUsers',
            'currentActiveUsers',
            'currentActiveAdminUsers',
            'currentActiveEditorUsers',
            'currentActiveViewerUsers',
          ])
          .exactOptional(),
        orgId: z.string().exactOptional(),
        orgIdIn: z.string().exactOptional(),
        orgSlug: z.string().exactOptional(),
        orgSlugIn: z.string().exactOptional(),
        page: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        plan: z.string().exactOptional(),
        planIn: z.string().exactOptional(),
        planNot: z.string().exactOptional(),
        region: z.string().exactOptional(),
        regionIn: z.array(z.string()).exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z.string().exactOptional(),
        status: z.string().exactOptional(),
        updatedOrCreatedAtMin: z.iso.datetime({ offset: true }).exactOptional(),
        url: z.string().exactOptional(),
        version: z.string().exactOptional(),
        versionIn: z.array(z.string()).exactOptional(),
        versionNot: z.string().exactOptional(),
        versionNotIn: z.array(z.string()).exactOptional(),
      }),
    )
    .output(GetInstances200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstances: t.procedure
    .input(PostInstancesRequestSchema)
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceId: t.procedure
    .input(z.object({ instanceId: z.string(), config: z.boolean().exactOptional() }))
    .output(FormattedApiInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceId: t.procedure
    .input(
      z.object({
        instanceId: z.string(),
        alerts: z.boolean().exactOptional(),
        deleteProtection: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        graphite: z.boolean().exactOptional(),
        issueLink: z.string().exactOptional(),
        k6OrgId: z.int().nullable().exactOptional(),
        labels: z.record(z.string(), z.string()).exactOptional(),
        logs: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        plan: z
          .enum([
            'free',
            'free-trial',
            'gcloud',
            'enterprise',
            'advanced',
            'payg',
            'fedramp',
            'trial',
            'logsdemo',
            'starter',
            'starter-prom',
            'basic',
            'basic-prom',
            'bundled',
            'fog',
          ])
          .exactOptional(),
        prometheus: z.boolean().exactOptional(),
        reasonType: z
          .enum([
            'bug',
            'securityVulnerability',
            'customerUpgradeShy',
            'customerBreaksUseCase',
            'customerRequest',
            'other',
          ])
          .exactOptional(),
        slug: z.string().exactOptional(),
        url: z.string().exactOptional(),
        version: z.string().exactOptional(),
        waitForReadiness: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceId: t.procedure
    .input(z.object({ instanceId: z.string() }))
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPlugins: t.procedure
    .input(
      z.object({
        instanceId: z.string(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        orderBy: z.enum(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']).exactOptional(),
      }),
    )
    .output(GetInstancePlugins200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPlugins: t.procedure
    .input(
      z.object({
        instanceId: z.string(),
        noRestart: z.boolean().exactOptional(),
        plugin: z.string(),
        version: z.string().exactOptional(),
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(z.object({ instanceId: z.string(), pluginSlugOrId: z.string() }))
    .output(FormattedApiInstancePluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      z.object({
        instanceId: z.string(),
        pluginSlugOrId: z.string(),
        noRestart: z.boolean().exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      z.object({
        instanceId: z.string(),
        pluginSlugOrId: z.string(),
        noRestart: z.boolean().exactOptional(),
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdReadiness: t.procedure
    .input(z.object({ instanceId: z.string() }))
    .output(FormattedApiInstanceReadinessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdConnections: t.procedure
    .input(z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }))
    .output(FormattedApiInstanceConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccounts: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        isDisabled: CreateServiceAccountBodyIsDisabledSchema.exactOptional(),
        name: z.string().meta({ description: 'service account name' }),
        role: z.string().meta({ description: "the service account's role" }),
      }),
    )
    .output(ServiceAccountDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsSearch: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        perpage: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'number of service accounts per page' })
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'page number to return' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'filter by service account name or login' })
          .exactOptional(),
      }),
    )
    .output(ServiceAccountSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    )
    .output(ServiceAccountProfileDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    )
    .output(z.array(TokenDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
        name: z.string().meta({ description: 'service account token name' }),
        secondsToLive: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'seconds until expiry; omit for no expiry' })
          .exactOptional(),
      }),
    )
    .output(NewApiKeyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
        tokenId: z.string().meta({ description: 'id of the service account token' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdUsers: t.procedure
    .input(
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        active: z
          .string()
          .meta({
            description:
              'only return users seen in the last month, ignored when activeSince is set',
          })
          .exactOptional(),
        activeSince: z
          .string()
          .meta({ description: 'only return users seen since this timestamp' })
          .exactOptional(),
        includeInternal: z
          .string()
          .meta({ description: 'include Grafana Labs internal users' })
          .exactOptional(),
      }),
    )
    .output(InstanceUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
