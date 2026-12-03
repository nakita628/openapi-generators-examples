import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const inventoryRouter = t.router({
  getInventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(80))),
          merchantIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          warehouseIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          externalSkuNames: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                item: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'FDC ID for this Item',
                      }),
                    ),
                    skuReference: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Sku reference name for this item' }),
                    ),
                  }).annotate({ description: 'Item this inventory data is based on' }),
                ),
                merchant: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Merchants name for this item' }),
                    ),
                  }).annotate({ description: 'Merchant that owns this item' }),
                ),
                quantity: Schema.optionalKey(
                  Schema.Struct({
                    total: Schema.optionalKey(
                      Schema.Struct({
                        availableToPromise: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Number of items that are available to be used in an order',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({
              pagination: Schema.optionalKey(
                Schema.Struct({
                  count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Count of records returned in response, this will be equal to or less then the limit parameter',
                    }),
                  ),
                  currentPage: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Current page of the response, this will match the page parameter',
                    }),
                  ),
                  total: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of records available to request',
                    }),
                  ),
                  totalPages: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of pages available to request',
                    }),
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
