import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const skuBindingRouter = t.router({
  postSkuBindingPvtSkusellerActivateSellerIdSkuSellerId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        skuSellerId: z.string().meta({ examples: ['71'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerAdmin: t.procedure
    .input(
      z.object({
        sellerId: z
          .string()
          .meta({ examples: ['vtxkfj7352'] })
          .exactOptional(),
        skuId: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        sellerSkuId: z
          .string()
          .meta({ examples: ['71'] })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        size: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          IsActive: z
            .boolean()
            .meta({ description: 'Defines if the SKU binding is active.' })
            .exactOptional(),
          IsPersisted: z
            .boolean()
            .meta({ description: 'Defines if the seller is persisted.' })
            .exactOptional(),
          IsRemoved: z
            .boolean()
            .meta({ description: 'Defines if the seller is removed.' })
            .exactOptional(),
          RequestedUpdateDate: z
            .string()
            .nullable()
            .meta({
              description:
                'Date when an SKU binding update was requested for the last time, in UTC format.',
            })
            .exactOptional(),
          SellerId: z
            .string()
            .meta({
              description:
                'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            })
            .exactOptional(),
          SellerStockKeepingUnitId: z
            .string()
            .meta({ description: "SKU ID in the seller's store." })
            .exactOptional(),
          SkuSellerId: z.int32().meta({ description: 'SKU Binding ID.' }).exactOptional(),
          StockKeepingUnitId: z
            .int32()
            .meta({ description: 'SKU ID in the VTEX marketplace.' })
            .exactOptional(),
          UpdateDate: z
            .string()
            .meta({
              description:
                'Date when the SKU binding was updated for the last time, in UTC format.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSkuId: t.procedure
    .input(z.object({ skuId: z.string().meta({ examples: ['10'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        skuSellerId: z.string().meta({ examples: ['71'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInsertion: t.procedure
    .input(
      z.object({
        IsActive: z.boolean().meta({ description: 'Defines if the SKU binding is active.' }),
        SellerId: z
          .string()
          .meta({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        SellerStockKeepingUnitId: z.string().meta({ description: 'SKU seller ID.' }),
        StockKeepingUnitId: z.int32().meta({ description: 'SKU ID in the marketplace.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerListBysellerIdSellerId: t.procedure
    .input(z.object({ sellerId: z.string().meta({ examples: ['vtxkfj7352'] }) }))
    .output(
      z.array(
        z
          .object({
            FreightCommissionPercentage: z
              .number()
              .nullable()
              .meta({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
              })
              .exactOptional(),
            IsActive: z
              .boolean()
              .meta({ description: 'Defines if the SKU binding is active.' })
              .exactOptional(),
            ProductCommissionPercentage: z
              .number()
              .nullable()
              .meta({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              })
              .exactOptional(),
            SellerId: z
              .string()
              .meta({
                description:
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
              })
              .exactOptional(),
            SellerStockKeepingUnitId: z
              .string()
              .meta({ description: "SKU ID in the seller's store." })
              .exactOptional(),
            StockKeepingUnitId: z
              .int32()
              .meta({ description: 'SKU ID in the marketplace.' })
              .exactOptional(),
          })
          .meta({
            examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerPagedSelleridSellerId: t.procedure
    .input(
      z.object({
        page: z.string().meta({ examples: ['1'] }),
        size: z.string().meta({ examples: ['2'] }),
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
      }),
    )
    .output(
      z.array(
        z
          .object({
            FreightCommissionPercentage: z
              .number()
              .nullable()
              .meta({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
              })
              .exactOptional(),
            IsActive: z
              .boolean()
              .meta({ description: 'Defines if the SKU binding is active.' })
              .exactOptional(),
            ProductCommissionPercentage: z
              .number()
              .nullable()
              .meta({
                description:
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              })
              .exactOptional(),
            SellerId: z
              .string()
              .meta({
                description:
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
              })
              .exactOptional(),
            SellerStockKeepingUnitId: z
              .string()
              .meta({ description: "SKU ID in the seller's store." })
              .exactOptional(),
            StockKeepingUnitId: z
              .int32()
              .meta({ description: 'SKU ID in the marketplace.' })
              .exactOptional(),
          })
          .meta({
            examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        sellerSkuId: z.string().meta({ examples: ['71'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    )
    .output(
      z
        .object({
          IsActive: z.boolean().meta({ description: 'Defines if the SKU binding is active.' }),
          IsPersisted: z.boolean().meta({ description: 'Defines if the seller is persisted.' }),
          IsRemoved: z.boolean().meta({ description: 'Defines if the seller is removed.' }),
          RequestedUpdateDate: z
            .string()
            .nullable()
            .meta({
              description:
                'Date when an SKU binding update was requested for the last time, in UTC format.',
            }),
          SellerId: z
            .string()
            .meta({
              description:
                'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            }),
          SellerStockKeepingUnitId: z.string().meta({ description: 'SKU seller ID.' }),
          SkuSellerId: z.int32().meta({ description: "SKU ID in the seller's store." }),
          StockKeepingUnitId: z.int32().meta({ description: 'SKU ID in the VTEX marketplace.' }),
          UpdateDate: z
            .string()
            .meta({
              description:
                'Date when the SKU binding was updated for the last time, in UTC format.',
            }),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
        StockKeepingUnitId: z
          .int32()
          .meta({ description: 'SKU ID in the marketplace.', examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
