import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IntegrationCredentialsInputSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationSchema,
  ListedNangoFunctionSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(IntegrationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.String.annotate({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Schema.String.annotate({ description: 'The provider unique name.' }),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to forward webhooks received for this integration. Defaults to true.',
            }),
          ),
          credentials: Schema.optionalKey(
            Schema.Union([
              IntegrationCredentialsInputSchema,
              IntegrationNangoManagedCredentialsInputSchema,
            ]).annotate({
              description:
                'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
            }),
          ),
          integration_config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
            }),
          ),
          custom: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsQuickstart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.String.annotate({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Schema.String.annotate({ description: 'The provider unique name.' }),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to forward webhooks for this integration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uniqueKey: Schema.String,
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['webhook', 'credentials']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationFullSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsUniqueKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uniqueKey: Schema.String,
          unique_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique integration ID, which you will use in the other API calls to reference this integration.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to forward webhooks received for this integration.',
            }),
          ),
          credentials: Schema.optionalKey(
            IntegrationCredentialsInputSchema.annotate({
              description:
                'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
            }),
          ),
          integration_config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
            }),
          ),
          custom: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uniqueKey: Schema.String,
          type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(ListedNangoFunctionSchema),
          pagination: Schema.Struct({
            total: Schema.Number.check(Schema.isInt()),
            page: Schema.Number.check(Schema.isInt()),
            limit: Schema.Number.check(Schema.isInt()),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uniqueKey: Schema.String,
          name: Schema.String,
          type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ListedNangoFunctionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uniqueKey: Schema.String,
          name: Schema.String,
          type: Schema.Literals(['action', 'sync', 'tool', 'function']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Struct({ success: Schema.Boolean }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsNameCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uniqueKey: Schema.String,
          name: Schema.String,
          type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['sync', 'action', 'on-event', 'tool']).annotate({
            description: 'The function type. `action` is deprecated.',
          }),
          code: Schema.String.annotate({
            description: 'The TypeScript source code of the function.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
