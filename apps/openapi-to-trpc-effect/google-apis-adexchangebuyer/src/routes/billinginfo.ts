import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BillingInfoListSchema, BillingInfoSchema, BudgetSchema } from '../components'

const t = initTRPC.create()

export const billinginfoRouter = t.router({
  getBillinginfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingInfoListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountIdBillingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          billingId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BudgetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillinginfoAccountIdBillingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          billingId: Schema.String,
          budgetAmount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency code for the buyer. This cannot be altered here.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique id that describes this item.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#budget')),
          ).annotate({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BudgetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillinginfoAccountIdBillingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          billingId: Schema.String,
          budgetAmount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency code for the buyer. This cannot be altered here.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique id that describes this item.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#budget')),
          ).annotate({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BudgetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
