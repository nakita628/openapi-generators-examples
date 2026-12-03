import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountingRouter = t.router({
  getAccounting: t.procedure
    .input(
      v.object({
        fromDate: v.string(),
        toDate: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 80),
        warehouseIds: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        orderIds: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        hydrate: v.array(v.literal('items')),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                fees: v.partial(
                  v.object({
                    box: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    envelope: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    fulfillment: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    insert: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    kitting: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    picking: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    postage: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    print: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    total: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                  }),
                ),
                itemCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of items accounted for'),
                ),
                items: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                      name: v.string(),
                      quantity: v.pipe(v.number(), v.integer(), v.minValue(1)),
                      wmsItemId: v.string(),
                    }),
                  ),
                ),
                merchant: v.partial(
                  v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    name: v.pipe(v.string(), v.description('Name of the merchant')),
                  }),
                ),
                order: v.partial(
                  v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('FDC order id')),
                    invoiceDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('Date of the order when it was recorded by accounting.'),
                    ),
                    merchantOrderId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Merchant order id'),
                    ),
                    recordedDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('Date of the order when it was initially received.'),
                    ),
                  }),
                ),
                warehouse: v.partial(
                  v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    shortName: v.pipe(v.string(), v.description('Name of the merchant')),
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
