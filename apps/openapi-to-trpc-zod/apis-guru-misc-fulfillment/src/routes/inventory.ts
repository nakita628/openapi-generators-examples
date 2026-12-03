import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const inventoryRouter = t.router({
  getInventory: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(1).max(200).default(80).exactOptional(),
        merchantIds: z.array(z.int()).exactOptional(),
        warehouseIds: z.array(z.int()).exactOptional(),
        externalSkuNames: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              item: z
                .object({
                  id: z.int().meta({ description: 'FDC ID for this Item' }).exactOptional(),
                  skuReference: z
                    .string()
                    .meta({ description: 'Sku reference name for this item' })
                    .exactOptional(),
                })
                .meta({ description: 'Item this inventory data is based on' })
                .exactOptional(),
              merchant: z
                .object({
                  name: z
                    .string()
                    .meta({ description: 'Merchants name for this item' })
                    .exactOptional(),
                })
                .meta({ description: 'Merchant that owns this item' })
                .exactOptional(),
              quantity: z
                .object({
                  total: z
                    .object({
                      availableToPromise: z
                        .int()
                        .meta({
                          description: 'Number of items that are available to be used in an order',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        meta: z
          .object({
            pagination: z
              .object({
                count: z
                  .int()
                  .meta({
                    description:
                      'Count of records returned in response, this will be equal to or less then the limit parameter',
                  })
                  .exactOptional(),
                currentPage: z
                  .int()
                  .meta({
                    description: 'Current page of the response, this will match the page parameter',
                  })
                  .exactOptional(),
                total: z
                  .int()
                  .meta({ description: 'Total number of records available to request' })
                  .exactOptional(),
                totalPages: z
                  .int()
                  .meta({ description: 'Total number of pages available to request' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
