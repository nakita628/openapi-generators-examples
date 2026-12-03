import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const marketdataRouter = t.router({
  getMarketdataExchangeComponents: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Complete: Schema.optionalKey(Schema.Boolean),
            ConId: Schema.optionalKey(Schema.Number),
            mapping: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  bit: Schema.optionalKey(Schema.Number),
                  code: Schema.optionalKey(Schema.String),
                  exchange: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketdataSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            conid: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The internal IB identifier for the trading product specified as an integer.',
              }),
            ),
            currency: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The currency in which the given pair trades.',
              }),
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
              Schema.String.annotate({
                description: 'The instrument type of the contract (CASH).',
              }),
            ),
          }),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Bid: Schema.optionalKey(
              Schema.Struct({
                market: Schema.optionalKey(Schema.Number),
                price: Schema.optionalKey(Schema.Number),
                size: Schema.optionalKey(Schema.Number),
              }),
            ),
            Closing: Schema.optionalKey(
              Schema.Struct({ price: Schema.optionalKey(Schema.Number) }),
            ),
            Complete: Schema.optionalKey(Schema.Boolean),
            Conid: Schema.optionalKey(Schema.String),
            Offer: Schema.optionalKey(
              Schema.Struct({
                market: Schema.optionalKey(Schema.Number),
                price: Schema.optionalKey(Schema.Number),
                size: Schema.optionalKey(Schema.Number),
              }),
            ),
            Temporality: Schema.optionalKey(
              Schema.Literals([0, 1]).annotate({
                description: '0 = Real time data\n1 = Delayed data\n',
              }),
            ),
            Trade: Schema.optionalKey(
              Schema.Struct({
                market: Schema.optionalKey(Schema.Number),
                price: Schema.optionalKey(Schema.Number),
                size: Schema.optionalKey(Schema.Number),
                time: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
