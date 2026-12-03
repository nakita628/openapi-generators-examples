import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const skuBindingRouter = t.router({
  postSkuBindingPvtSkusellerActivateSellerIdSkuSellerId: t.procedure
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerAdmin: t.procedure
    .input(
      v.partial(
        v.object({
          sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
          skuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
          isActive: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          size: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
            IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
            IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
            RequestedUpdateDate: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Date when an SKU binding update was requested for the last time, in UTC format.',
              ),
            ),
            SellerId: v.pipe(
              v.string(),
              v.description(
                'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
              ),
            ),
            SellerStockKeepingUnitId: v.pipe(
              v.string(),
              v.description("SKU ID in the seller's store."),
            ),
            SkuSellerId: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('SKU Binding ID.'),
            ),
            StockKeepingUnitId: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('SKU ID in the VTEX marketplace.'),
            ),
            UpdateDate: v.pipe(
              v.string(),
              v.description(
                'Date when the SKU binding was updated for the last time, in UTC format.',
              ),
            ),
          }),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuId: t.procedure
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSkuId: t.procedure
    .input(v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['10'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerId: t.procedure
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInsertion: t.procedure
    .input(
      v.object({
        IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
        SellerId: v.pipe(
          v.string(),
          v.description(
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          ),
        ),
        SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('SKU ID in the marketplace.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerListBysellerIdSellerId: t.procedure
    .input(v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })) }))
    .output(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              FreightCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
                ),
              ),
              IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
              ProductCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                ),
              ),
              SellerId: v.pipe(
                v.string(),
                v.description(
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                ),
              ),
              SellerStockKeepingUnitId: v.pipe(
                v.string(),
                v.description("SKU ID in the seller's store."),
              ),
              StockKeepingUnitId: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('SKU ID in the marketplace.'),
              ),
            }),
          ),
          v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerPagedSelleridSellerId: t.procedure
    .input(
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        size: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              FreightCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
                ),
              ),
              IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
              ProductCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                ),
              ),
              SellerId: v.pipe(
                v.string(),
                v.description(
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                ),
              ),
              SellerStockKeepingUnitId: v.pipe(
                v.string(),
                v.description("SKU ID in the seller's store."),
              ),
              StockKeepingUnitId: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('SKU ID in the marketplace.'),
              ),
            }),
          ),
          v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuId: t.procedure
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
          IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
          IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
          RequestedUpdateDate: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Date when an SKU binding update was requested for the last time, in UTC format.',
            ),
          ),
          SellerId: v.pipe(
            v.string(),
            v.description(
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            ),
          ),
          SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
          SkuSellerId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("SKU ID in the seller's store."),
          ),
          StockKeepingUnitId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('SKU ID in the VTEX marketplace.'),
          ),
          UpdateDate: v.pipe(
            v.string(),
            v.description(
              'Date when the SKU binding was updated for the last time, in UTC format.',
            ),
          ),
        }),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('SKU ID in the marketplace.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
