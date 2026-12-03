import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const returnsRouter = t.router({
  getReturns: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comments: Schema.optionalKey(Schema.NullOr(Schema.String)),
                createdAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                createdBy: Schema.suspend(
                  () =>
                    Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                ),
                id: Schema.Number.check(Schema.isInt()),
                order: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      merchantId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      merchantOrderId: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                reason: Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  title: Schema.String,
                }),
                returnedBy: Schema.optionalKey(Schema.String),
                rmaItems: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      comments: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      item: Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          sku: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      nonRestockedReason: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            title: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                      quantityExpected: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                      quantityRestocked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      quantityReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      quantityShipped: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                rmaNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
                status: Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  title: Schema.String,
                }),
                updatedAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                updatedBy: Schema.Struct({ id: Schema.Number.check(Schema.isInt()) }),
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
  putReturns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              quantityExpected: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
              ).annotate({ jsonSchemaExamples: [1] }),
              sku: Schema.String,
            }),
          ),
          merchantOrderId: Schema.optionalKey(Schema.String),
          recipient: Schema.suspend(
            () => Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
          ),
          rmaNumber: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              quantityExpected: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
              ).annotate({ jsonSchemaExamples: [1] }),
              sku: Schema.String,
            }),
          ),
          merchantOrderId: Schema.optionalKey(Schema.String),
          recipient: Schema.Struct({
            address1: Schema.String,
            address2: Schema.optionalKey(Schema.String),
            addressLocality: Schema.String.annotate({ description: 'City' }),
            addressRegion: Schema.String.annotate({ description: 'Province / State' }),
            companyName: Schema.optionalKey(Schema.String),
            country: Schema.String.annotate({
              description: 'Ideally provide the two character ISO code',
            }),
            email: Schema.optionalKey(Schema.String),
            firstName: Schema.String,
            id: Schema.Number.check(Schema.isInt()),
            iso: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                iso2: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
                    description: 'Two character ISO code',
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Country Name' })),
              }),
            ),
            lastName: Schema.String,
            phone: Schema.optionalKey(Schema.String),
            postalCode: Schema.String.annotate({ description: 'Postal Code / Zip' }),
            updatedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            updatedBy: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
              ),
            ),
          }).annotate({ description: '' }),
          rmaNumber: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
