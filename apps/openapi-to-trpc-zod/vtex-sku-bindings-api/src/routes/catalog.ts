import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogPvtSkusellersSkuId: t.procedure
    .input(z.object({ skuId: z.string().meta({ examples: ['1'] }) }))
    .output(
      z
        .array(
          z
            .object({
              Id: z.int32().meta({ description: 'SKU Binding ID.' }).exactOptional(),
              IsActive: z
                .boolean()
                .meta({ description: 'Defines if the SKU binding is active.' })
                .exactOptional(),
              LastUpdateDate: z
                .string()
                .meta({
                  description:
                    'Date when the SKU binding was updated for the last time, in UTC format.',
                })
                .exactOptional(),
              SalesPolicy: z.int32().meta({ description: 'Sales policy ID.' }).exactOptional(),
              SellerId: z
                .string()
                .meta({
                  description:
                    'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                })
                .exactOptional(),
              SellerSkuId: z.string().meta({ description: 'SKU seller ID.' }).exactOptional(),
              StockKeepingUnitId: z
                .int32()
                .meta({ description: 'SKU ID in the VTEX marketplace.' })
                .exactOptional(),
            })
            .meta({
              description: 'Object with information about an SKU Binding.',
              examples: [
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
        )
        .meta({ description: 'Array containing objects with information about each SKU Binding.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
