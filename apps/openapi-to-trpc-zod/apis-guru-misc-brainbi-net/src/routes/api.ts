import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAnalyzePricing: t.procedure
    .input(
      z.object({
        url: z
          .string()
          .meta({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomers: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogin: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['{{email}}'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['{{password}}'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogout: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['{{email}}'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrders: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrders1137: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProducts: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiProducts1137: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegister: t.procedure
    .input(
      z.object({
        first_name: z
          .string()
          .meta({ examples: ['Felix'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ examples: ['Weber'] })
          .exactOptional(),
        company_name: z
          .string()
          .meta({ examples: ['Fiverr'] })
          .exactOptional(),
        shop_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['fiverr2@fiverr.de'] })
          .exactOptional(),
        store_name: z
          .string()
          .meta({ examples: ['Fiverr Store'] })
          .exactOptional(),
        store_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['12345678'] })
          .exactOptional(),
        fromuser: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegisterWoocommerce: t.procedure
    .input(
      z.object({
        first_name: z
          .string()
          .meta({ examples: ['Felix'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ examples: ['Weber'] })
          .exactOptional(),
        company_name: z
          .string()
          .meta({ examples: ['Fiverr'] })
          .exactOptional(),
        shop_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['fiver3r23@fiverr.de'] })
          .exactOptional(),
        store_name: z
          .string()
          .meta({ examples: ['Fiverr Store'] })
          .exactOptional(),
        store_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['12345678'] })
          .exactOptional(),
        fromuser: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        api_url: z
          .string()
          .meta({ examples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'] })
          .exactOptional(),
        consumer_key: z
          .string()
          .meta({ examples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'] })
          .exactOptional(),
        consumer_secret: z
          .string()
          .meta({ examples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRule: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleRuleData1: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleRuleData1Latest: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeoRankingLatest: t.procedure
    .input(
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
