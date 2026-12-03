import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BillingInfoListSchema, BillingInfoSchema, BudgetSchema } from '../components'

const t = initTRPC.create()

export const billinginfoRouter = t.router({
  getBillinginfo: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .output(BillingInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.int(),
      }),
    )
    .output(BillingInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountIdBillingId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        billingId: z.string(),
      }),
    )
    .output(BudgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillinginfoAccountIdBillingId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        billingId: z.string(),
        budgetAmount: z
          .string()
          .meta({
            description:
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: 'The currency code for the buyer. This cannot be altered here.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique id that describes this item.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#budget')
          .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' })
          .exactOptional(),
      }),
    )
    .output(BudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillinginfoAccountIdBillingId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        billingId: z.string(),
        budgetAmount: z
          .string()
          .meta({
            description:
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: 'The currency code for the buyer. This cannot be altered here.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique id that describes this item.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#budget')
          .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' })
          .exactOptional(),
      }),
    )
    .output(BudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
