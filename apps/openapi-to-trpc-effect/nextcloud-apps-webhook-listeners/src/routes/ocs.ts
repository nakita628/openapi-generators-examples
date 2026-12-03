import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { OCSMetaSchema, WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uri: Schema.NullOr(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(WebhookInfoSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          httpMethod: Schema.String.annotate({
            description: 'HTTP method to use to contact the webhook',
          }),
          uri: Schema.String.annotate({ description: 'Webhook URI endpoint' }),
          event: Schema.String.annotate({ description: 'Event class name to listen to' }),
          eventFilter: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
              description: 'Mongo filter to apply to the serialized data to decide if firing',
            }),
          ),
          userIdFilter: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Array of headers to send',
            }),
          ),
          authMethod: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['none', 'header'])).annotate({
              description: 'Authentication method to use',
            }),
          ),
          authData: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
              description: 'Array of data for authentication',
            }),
          ),
          tokenNeeded: Schema.NullOr(
            Schema.Struct({
              user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
              user_roles: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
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
            ),
          httpMethod: Schema.String.annotate({
            description: 'HTTP method to use to contact the webhook',
          }),
          uri: Schema.String.annotate({ description: 'Webhook URI endpoint' }),
          event: Schema.String.annotate({ description: 'Event class name to listen to' }),
          eventFilter: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
              description: 'Mongo filter to apply to the serialized data to decide if firing',
            }),
          ),
          userIdFilter: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Array of headers to send',
            }),
          ),
          authMethod: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['none', 'header'])).annotate({
              description: 'Authentication method to use',
            }),
          ),
          authData: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
              description: 'Array of data for authentication',
            }),
          ),
          tokenNeeded: Schema.NullOr(
            Schema.Struct({
              user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
              user_roles: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Boolean }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Union([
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
              ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
