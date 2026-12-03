import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CreateOAuthClientRequestSchema,
  OAuthClientSchema,
  PaginationSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsRouter = t.router({
  getWebhookSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filter_type: Schema.optionalKey(Schema.Literals(['account', 'service', 'team'])),
          filter_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            webhook_subscriptions: Schema.Array(WebhookSubscriptionSchema),
          })
          const M1 = PaginationSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          webhook_subscription: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A short description of the webhook subscription.',
                }),
              ),
              events: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMinLength(1), Schema.isUnique())
                  .annotate({
                    description: 'The set of outbound event types the subscription will receive.',
                  }),
              ),
              filter: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([
                      'account_reference',
                      'service_reference',
                      'team_reference',
                    ]).annotate({ description: 'The type of object being used as the filter.' }),
                  ),
                }),
              ),
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
                }),
              ),
              oauth_client_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsIdPing: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsOauthClients: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ oauth_clients: Schema.optionalKey(Schema.Array(OAuthClientSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsOauthClients: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOAuthClientRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ oauth_client: Schema.optionalKey(OAuthClientSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsOauthClientsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ oauth_client: Schema.optionalKey(OAuthClientSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsOauthClientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          oauth_client: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'A human-readable name for the OAuth client',
                jsonSchemaExamples: ['Updated ServiceNow Integration'],
              }),
            ),
            client_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'The OAuth client ID provided by the OAuth server',
                jsonSchemaExamples: ['oauth-client-id'],
              }),
            ),
            client_secret: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'The OAuth client secret provided by the OAuth server',
                jsonSchemaExamples: ['oauth-secret-id'],
              }),
            ),
            scope: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'The OAuth scopes requested for this client',
                jsonSchemaExamples: ['read write admin'],
              }),
            ),
            token_url: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'The OAuth token endpoint URL',
                jsonSchemaExamples: ['https://foo.oauth-server.com/oauth_token.do'],
              }),
            ),
            grant_type: Schema.optionalKey(
              Schema.Literal('client_credentials').annotate({
                description:
                  'The OAuth grant type (currently only client_credentials is supported)',
                jsonSchemaExamples: ['client_credentials'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ oauth_client: Schema.optionalKey(OAuthClientSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsOauthClientsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
