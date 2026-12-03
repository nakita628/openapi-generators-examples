import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const accountingRouter = t.router({
  getAccounting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.String,
          toDate: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(80))),
          warehouseIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          orderIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          hydrate: Schema.Array(Schema.Literal('items')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                fees: Schema.optionalKey(
                  Schema.Struct({
                    box: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    envelope: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    fulfillment: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    insert: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    kitting: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    picking: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    postage: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    print: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '' }),
                    ),
                  }),
                ),
                itemCount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of items accounted for',
                  }),
                ),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                      ),
                      name: Schema.optionalKey(Schema.String),
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                      ),
                      wmsItemId: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                merchant: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the merchant' }),
                    ),
                  }),
                ),
                order: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'FDC order id' }),
                    ),
                    invoiceDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({
                        description: 'Date of the order when it was recorded by accounting.',
                      }),
                    ),
                    merchantOrderId: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Merchant order id',
                      }),
                    ),
                    recordedDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({
                        description: 'Date of the order when it was initially received.',
                      }),
                    ),
                  }),
                ),
                warehouse: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                    ),
                    shortName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the merchant' }),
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
