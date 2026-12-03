import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogPvtSkusellersSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU Binding ID.' }),
            ),
            IsActive: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
            ),
            LastUpdateDate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Date when the SKU binding was updated for the last time, in UTC format.',
              }),
            ),
            SalesPolicy: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sales policy ID.' }),
            ),
            SellerId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
              }),
            ),
            SellerSkuId: Schema.optionalKey(
              Schema.String.annotate({ description: 'SKU seller ID.' }),
            ),
            StockKeepingUnitId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'SKU ID in the VTEX marketplace.',
              }),
            ),
          }).annotate({
            description: 'Object with information about an SKU Binding.',
            jsonSchemaExamples: [
              [
                {
                  Id: 48,
                  IsActive: true,
                  LastUpdateDate: '2020-10-21T19:13:00.657',
                  SalesPolicy: 0,
                  SellerId: 'cosmetics1',
                  SellerSkuId: '42',
                  StockKeepingUnitId: 1,
                },
              ],
            ],
          }),
        ).annotate({
          description: 'Array containing objects with information about each SKU Binding.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
