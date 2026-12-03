import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const secdefRouter = t.router({
  getSecdef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The internal IB identifier for the trading product specified as an integer.',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({ description: 'The currency in which the given pair trades.' }),
          ),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The exchange on which the trading product is listed (required for type=STK).',
            }),
          ),
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The symbol that identifies the trading product.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The instrument type of the contract (CASH).' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            CompanyName: Schema.optionalKey(Schema.String),
            ContractId: Schema.optionalKey(Schema.Number),
            Currency: Schema.optionalKey(Schema.String),
            Exchange: Schema.optionalKey(Schema.String),
            SecurityType: Schema.optionalKey(Schema.String),
            Ticker: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
