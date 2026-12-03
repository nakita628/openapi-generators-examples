import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const inventoryRouter = t.router({
  getInventory: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 80),
        merchantIds: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        warehouseIds: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        externalSkuNames: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                item: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('FDC ID for this Item'),
                      ),
                      skuReference: v.pipe(
                        v.string(),
                        v.description('Sku reference name for this item'),
                      ),
                    }),
                  ),
                  v.description('Item this inventory data is based on'),
                ),
                merchant: v.pipe(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.description('Merchants name for this item')),
                    }),
                  ),
                  v.description('Merchant that owns this item'),
                ),
                quantity: v.partial(
                  v.object({
                    total: v.partial(
                      v.object({
                        availableToPromise: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Number of items that are available to be used in an order',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
          meta: v.partial(
            v.object({
              pagination: v.partial(
                v.object({
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Count of records returned in response, this will be equal to or less then the limit parameter',
                    ),
                  ),
                  currentPage: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Current page of the response, this will match the page parameter',
                    ),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of records available to request'),
                  ),
                  totalPages: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of pages available to request'),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
