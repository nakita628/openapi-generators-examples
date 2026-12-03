import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TrelloIDSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          callbackURL: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          idModel: TrelloIDSchema,
          active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          callbackURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          idModel: Schema.optionalKey(TrelloIDSchema),
          active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          field: Schema.Literals([
            'active',
            'callbackURL',
            'description',
            'idModel',
            'consecutiveFailures',
            'firstConsecutiveFailDate',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
