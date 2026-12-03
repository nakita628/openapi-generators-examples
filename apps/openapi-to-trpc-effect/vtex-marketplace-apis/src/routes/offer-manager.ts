import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { Sku2Schema } from '../components'

const t = initTRPC.create()

export const offerManagerRouter = t.router({
  getOfferManagerPvtOffers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['availability,desc'] }),
          ),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(21)),
          ),
          fq: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['skuId:172'] })),
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            BrandId: Schema.Number.check(Schema.isInt32())
              .pipe(Schema.withDecodingDefault(Effect.succeed(2004291)))
              .annotate({
                description:
                  "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
              }),
            CategoryId: Schema.Number.check(Schema.isInt32())
              .pipe(Schema.withDecodingDefault(Effect.succeed(1563)))
              .annotate({
                description:
                  "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
              }),
            LastModified: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('2021-05-06T21:37:24.262529')),
            ).annotate({ description: 'Last date the offer was modified.' }),
            ProductId: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('941947')),
            ).annotate({
              description:
                "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
            }),
            ProductName: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Name of the Product - 123')),
            ).annotate({ description: "Name of the offer's product." }),
            Skus: Schema.Array(Sku2Schema).annotate({ description: 'Array of SKUs in the offer.' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          productId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('123456'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductIdSkuSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          productId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('123456'))),
          skuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
