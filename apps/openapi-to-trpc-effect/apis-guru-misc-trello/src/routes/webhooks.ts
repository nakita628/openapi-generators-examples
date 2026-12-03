import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          active: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          callbackURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A valid URL that is reachable with a HEAD request',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          idModel: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the model that should be hooked' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          active: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          callbackURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A valid URL that is reachable with a HEAD request',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          idModel: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the model that should be hooked' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idWebhook: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idWebhook: Schema.String,
          key: Schema.String,
          token: Schema.String,
          active: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          callbackURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A valid URL that is reachable with a HEAD request',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          idModel: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the model that should be hooked' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idWebhook: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idWebhook: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookCallbackURL: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idWebhook: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A valid URL that is reachable with a HEAD request',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idWebhook: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookIdModel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idWebhook: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the model to be monitored' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idWebhook: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
