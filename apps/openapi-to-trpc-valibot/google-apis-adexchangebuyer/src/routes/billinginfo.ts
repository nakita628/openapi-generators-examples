import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BillingInfoListSchema, BillingInfoSchema, BudgetSchema } from '../components'

const t = initTRPC.create()

export const billinginfoRouter = t.router({
  getBillinginfo: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    )
    .output(BillingInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BillingInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountIdBillingId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        billingId: v.string(),
      }),
    )
    .output(BudgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillinginfoAccountIdBillingId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        billingId: v.string(),
        budgetAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
            ),
          ),
        ),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code for the buyer. This cannot be altered here.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('The unique id that describes this item.')),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adexchangebuyer#budget'),
          v.description('The kind of the resource, i.e. "adexchangebuyer#budget".'),
        ),
      }),
    )
    .output(BudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillinginfoAccountIdBillingId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        billingId: v.string(),
        budgetAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
            ),
          ),
        ),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code for the buyer. This cannot be altered here.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('The unique id that describes this item.')),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adexchangebuyer#budget'),
          v.description('The kind of the resource, i.e. "adexchangebuyer#budget".'),
        ),
      }),
    )
    .output(BudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
