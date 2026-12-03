import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.optionalKey(Schema.String),
          clusterIdIn: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          hosted: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(Schema.String),
          idIn: Schema.optionalKey(Schema.String),
          idMin: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includeLabels: Schema.optionalKey(Schema.Boolean),
          includePromCurrentActiveSeries: Schema.optionalKey(Schema.Boolean),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          nameIn: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          orgId: Schema.optionalKey(Schema.String),
          orgIdIn: Schema.optionalKey(Schema.String),
          orgSlug: Schema.optionalKey(Schema.String),
          orgSlugIn: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          plan: Schema.optionalKey(Schema.String),
          planIn: Schema.optionalKey(Schema.String),
          planNot: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          regionIn: Schema.optionalKey(Schema.Array(Schema.String)),
          slug: Schema.optionalKey(Schema.String),
          slugIn: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          updatedOrCreatedAtMin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          url: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          versionIn: Schema.optionalKey(Schema.Array(Schema.String)),
          versionNot: Schema.optionalKey(Schema.String),
          versionNotIn: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInstances200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstances: t.procedure
    .input(Schema.toStandardSchemaV1(PostInstancesRequestSchema))
    .output(Schema.toStandardSchemaV1(FormattedApiInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instanceId: Schema.String, config: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String,
          alerts: Schema.optionalKey(Schema.Boolean),
          deleteProtection: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.String),
          graphite: Schema.optionalKey(Schema.Boolean),
          issueLink: Schema.optionalKey(Schema.String),
          k6OrgId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          logs: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          prometheus: Schema.optionalKey(Schema.Boolean),
          reasonType: Schema.optionalKey(
            Schema.Literals([
              'bug',
              'securityVulnerability',
              'customerUpgradeShy',
              'customerBreaksUseCase',
              'customerRequest',
              'other',
            ]),
          ),
          slug: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          waitForReadiness: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FormattedApiInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPlugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String,
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          orderBy: Schema.optionalKey(
            Schema.Literals(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInstancePlugins200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPlugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String,
          noRestart: Schema.optionalKey(Schema.Boolean),
          plugin: Schema.String,
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instanceId: Schema.String, pluginSlugOrId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String,
          pluginSlugOrId: Schema.String,
          noRestart: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String,
          pluginSlugOrId: Schema.String,
          noRestart: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdReadiness: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FormattedApiInstanceReadinessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiInstanceConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          isDisabled: Schema.optionalKey(CreateServiceAccountBodyIsDisabledSchema),
          name: Schema.String.annotate({ description: 'service account name' }),
          role: Schema.String.annotate({ description: "the service account's role" }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAccountDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          perpage: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'number of service accounts per page' }),
          ),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'page number to return' }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'filter by service account name or login' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAccountSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAccountProfileDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TokenDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
          name: Schema.String.annotate({ description: 'service account token name' }),
          secondsToLive: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'seconds until expiry; omit for no expiry' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewApiKeyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
          tokenId: Schema.String.annotate({ description: 'id of the service account token' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          active: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'only return users seen in the last month, ignored when activeSince is set',
            }),
          ),
          activeSince: Schema.optionalKey(
            Schema.String.annotate({ description: 'only return users seen since this timestamp' }),
          ),
          includeInternal: Schema.optionalKey(
            Schema.String.annotate({ description: 'include Grafana Labs internal users' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstanceUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
