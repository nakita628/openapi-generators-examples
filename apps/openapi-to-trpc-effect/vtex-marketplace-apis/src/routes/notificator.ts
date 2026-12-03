import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const notificatorRouter = t.router({
  postNotificatorSellerIdChangenotificationSkuIdInventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          skuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificatorSellerIdChangenotificationSkuIdPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          skuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
