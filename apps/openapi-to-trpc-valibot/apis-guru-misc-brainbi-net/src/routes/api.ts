import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAnalyzePricing: t.procedure
    .input(
      v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomers: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogin: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogout: t.procedure
    .input(
      v.partial(v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrders: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrders1137: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProducts: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiProducts1137: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegister: t.procedure
    .input(
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.metadata({ examples: ['Felix'] })),
          last_name: v.pipe(v.string(), v.metadata({ examples: ['Weber'] })),
          company_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr'] })),
          shop_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['fiverr2@fiverr.de'] })),
          store_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr Store'] })),
          store_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          fromuser: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegisterWoocommerce: t.procedure
    .input(
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.metadata({ examples: ['Felix'] })),
          last_name: v.pipe(v.string(), v.metadata({ examples: ['Weber'] })),
          company_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr'] })),
          shop_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['fiver3r23@fiverr.de'] })),
          store_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr Store'] })),
          store_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          fromuser: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          api_url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'] }),
          ),
          consumer_key: v.pipe(
            v.string(),
            v.metadata({ examples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'] }),
          ),
          consumer_secret: v.pipe(
            v.string(),
            v.metadata({ examples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRule: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleRuleData1: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleRuleData1Latest: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeoRankingLatest: t.procedure
    .input(v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
