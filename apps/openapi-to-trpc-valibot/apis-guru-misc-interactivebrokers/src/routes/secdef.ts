import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const secdefRouter = t.router({
  getSecdef: t.procedure
    .input(
      v.partial(
        v.object({
          conid: v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer.',
            ),
          ),
          currency: v.pipe(
            v.string(),
            v.description('The currency in which the given pair trades.'),
          ),
          exchange: v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (required for type=STK).',
            ),
          ),
          symbol: v.pipe(
            v.string(),
            v.description('The symbol that identifies the trading product.'),
          ),
          type: v.pipe(v.string(), v.description('The instrument type of the contract (CASH).')),
        }),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            CompanyName: v.string(),
            ContractId: v.number(),
            Currency: v.string(),
            Exchange: v.string(),
            SecurityType: v.string(),
            Ticker: v.string(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
