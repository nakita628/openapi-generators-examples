import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const skuBindingRouter = t.router({
  postSkuBindingPvtSkusellerActivateSellerIdSkuSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          skuSellerId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          ),
          skuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          sellerSkuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['71'] })),
          isActive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
          ),
          IsPersisted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Defines if the seller is persisted.' }),
          ),
          IsRemoved: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Defines if the seller is removed.' }),
          ),
          RequestedUpdateDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Date when an SKU binding update was requested for the last time, in UTC format.',
            }),
          ),
          SellerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            }),
          ),
          SellerStockKeepingUnitId: Schema.optionalKey(
            Schema.String.annotate({ description: "SKU ID in the seller's store." }),
          ),
          SkuSellerId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU Binding ID.' }),
          ),
          StockKeepingUnitId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'SKU ID in the VTEX marketplace.',
            }),
          ),
          UpdateDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date when the SKU binding was updated for the last time, in UTC format.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            [
              {
                IsActive: true,
                IsPersisted: true,
                IsRemoved: false,
                RequestedUpdateDate: null,
                SellerId: 'vtxkfj7352',
                SellerStockKeepingUnitId: '71',
                SkuSellerId: 102,
                StockKeepingUnitId: 1,
                UpdateDate: '2021-04-12T20:06:59.413Z',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['10'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          skuSellerId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInsertion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IsActive: Schema.Boolean.annotate({
            description: 'Defines if the SKU binding is active.',
          }),
          SellerId: Schema.String.annotate({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
          SellerStockKeepingUnitId: Schema.String.annotate({ description: 'SKU seller ID.' }),
          StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the marketplace.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerListBysellerIdSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            FreightCommissionPercentage: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
              }),
            ),
            IsActive: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
            ),
            ProductCommissionPercentage: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              }),
            ),
            SellerId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
              }),
            ),
            SellerStockKeepingUnitId: Schema.optionalKey(
              Schema.String.annotate({ description: "SKU ID in the seller's store." }),
            ),
            StockKeepingUnitId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'SKU ID in the marketplace.',
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [
              {
                FreightCommissionPercentage: null,
                IsActive: true,
                ProductCommissionPercentage: null,
                SellerId: 'vtxkfj7352',
                SellerStockKeepingUnitId: '24',
                StockKeepingUnitId: 121,
              },
            ],
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerPagedSelleridSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          size: Schema.String.annotate({ jsonSchemaExamples: ['2'] }),
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            FreightCommissionPercentage: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
              }),
            ),
            IsActive: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
            ),
            ProductCommissionPercentage: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              }),
            ),
            SellerId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
              }),
            ),
            SellerStockKeepingUnitId: Schema.optionalKey(
              Schema.String.annotate({ description: "SKU ID in the seller's store." }),
            ),
            StockKeepingUnitId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'SKU ID in the marketplace.',
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [
              {
                FreightCommissionPercentage: null,
                IsActive: true,
                ProductCommissionPercentage: null,
                SellerId: 'vtxkfj7352',
                SellerStockKeepingUnitId: '24',
                StockKeepingUnitId: 121,
              },
            ],
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IsActive: Schema.Boolean.annotate({
            description: 'Defines if the SKU binding is active.',
          }),
          IsPersisted: Schema.Boolean.annotate({
            description: 'Defines if the seller is persisted.',
          }),
          IsRemoved: Schema.Boolean.annotate({ description: 'Defines if the seller is removed.' }),
          RequestedUpdateDate: Schema.NullOr(Schema.String).annotate({
            description:
              'Date when an SKU binding update was requested for the last time, in UTC format.',
          }),
          SellerId: Schema.String.annotate({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
          SellerStockKeepingUnitId: Schema.String.annotate({ description: 'SKU seller ID.' }),
          SkuSellerId: Schema.Number.check(Schema.isInt32()).annotate({
            description: "SKU ID in the seller's store.",
          }),
          StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the VTEX marketplace.',
          }),
          UpdateDate: Schema.String.annotate({
            description: 'Date when the SKU binding was updated for the last time, in UTC format.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              IsActive: true,
              IsPersisted: true,
              IsRemoved: false,
              RequestedUpdateDate: null,
              SellerId: 'myseller',
              SellerStockKeepingUnitId: '502',
              SkuSellerId: 799,
              StockKeepingUnitId: 50,
              UpdateDate: '2018-10-11T04:52:42.1',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the marketplace.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
