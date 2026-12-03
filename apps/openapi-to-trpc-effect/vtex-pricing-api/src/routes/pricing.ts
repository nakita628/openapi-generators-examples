import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  FixedPriceSchema,
  GetcomputedpriceSchema,
  GetpriceSchema,
  PricingConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricingConfig: t.procedure
    .output(Schema.toStandardSchemaV1(PricingConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingMigration: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasMigrated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the account has migrated to Pricing V2.',
              jsonSchemaExamples: [true],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the account is active.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalog: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            percentualModifier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Percentual modifier.' }),
            ),
            rules: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  context: Schema.optionalKey(
                    Schema.Struct({
                      brands: Schema.optionalKey(
                        Schema.Record(
                          Schema.String,
                          Schema.String.annotate({ description: 'Brand ID.' }),
                        ).annotate({
                          description:
                            'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                        }),
                      ),
                      categories: Schema.optionalKey(
                        Schema.Record(
                          Schema.String,
                          Schema.String.annotate({ description: 'Category ID.' }),
                        ).annotate({
                          description:
                            'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                        }),
                      ),
                      dateRange: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            from: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Date when rule will be activated. Date format: `RFC3339`.',
                              }),
                            ),
                            to: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Date when the rule will be deactivated. Date format: `RFC3339`.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description: 'The rule will be active during this time range.',
                        }),
                      ),
                      internalCategories: Schema.optionalKey(
                        Schema.NullOr(Schema.Struct({})).annotate({
                          description: 'Internal Categories.',
                        }),
                      ),
                      markupRange: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            from: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Item markup should be greater than or equal to this value.',
                              }),
                            ),
                            to: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Item markup should be less than or equal to this value.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                        }),
                      ),
                      stockStatuses: Schema.optionalKey(
                        Schema.NullOr(Schema.Struct({})).annotate({
                          description: 'Stock statuses.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                    }),
                  ),
                  id: Schema.optionalKey(Schema.Number.annotate({ description: 'Rule ID.' })),
                }).annotate({ description: 'Object containing a price table rule.' }),
              ).annotate({ description: 'Array of rules for the price table.' }),
            ),
            tradePolicyId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Trade Policy ID (Price Table ID).' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalogPriceTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['b2c'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          percentualModifier: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Percentual modifier.' }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                context: Schema.optionalKey(
                  Schema.Struct({
                    brands: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.String.annotate({ description: 'Brand ID.' }),
                      ).annotate({
                        description:
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                      }),
                    ),
                    categories: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.String.annotate({ description: 'Category ID.' }),
                      ).annotate({
                        description:
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                      }),
                    ),
                    dateRange: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Struct({
                          from: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Date when rule will be activated. Date format: `RFC3339`.',
                            }),
                          ),
                          to: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Date when the rule will be deactivated. Date format: `RFC3339`.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'The rule will be active during this time range.',
                      }),
                    ),
                    internalCategories: Schema.optionalKey(
                      Schema.NullOr(Schema.Struct({})).annotate({
                        description: 'Internal Categories.',
                      }),
                    ),
                    markupRange: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Struct({
                          from: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Item markup should be greater than or equal to this value.',
                            }),
                          ),
                          to: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Item markup should be less than or equal to this value.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                      }),
                    ),
                    stockStatuses: Schema.optionalKey(
                      Schema.NullOr(Schema.Struct({})).annotate({ description: 'Stock statuses.' }),
                    ),
                  }).annotate({
                    description:
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  }),
                ),
                id: Schema.optionalKey(Schema.Number.annotate({ description: 'Rule ID.' })),
              }).annotate({ description: 'Object containing a price table rule.' }),
            ).annotate({ description: 'Array of rules for the price table.' }),
          ),
          tradePolicyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Trade Policy ID (Price Table ID).' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPipelineCatalogPriceTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceTableId: Schema.String,
          rules: Schema.Array(
            Schema.Struct({
              context: Schema.Struct({
                brands: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({ description: 'Brand ID.', jsonSchemaExamples: ['421'] }),
                ).annotate({
                  description:
                    'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                }),
                categories: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'Category ID.',
                    jsonSchemaExamples: ['209'],
                  }),
                ).annotate({
                  description:
                    'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                }),
                dateRange: Schema.Struct({
                  from: Schema.String.annotate({
                    description: 'Date when rule will be activated. Date format: `RFC3339`.',
                    jsonSchemaExamples: ['2019-10-23T19:00:00.000Z'],
                  }),
                  to: Schema.String.annotate({
                    description: 'Date when the rule will be deactivated. Date format: `RFC3339`.',
                    jsonSchemaExamples: ['2019-10-26T00:00:00.000Z'],
                  }),
                }).annotate({ description: 'The rule will be active during this time range.' }),
                internalCategories: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description: 'Internal Categories.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                markupRange: Schema.NullOr(
                  Schema.Struct({
                    from: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Item markup should be greater than or equal to this value.',
                      jsonSchemaExamples: [0],
                    }),
                    to: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Item markup should be less than or equal to this value.',
                      jsonSchemaExamples: [200],
                    }),
                  }),
                ).annotate({
                  description:
                    "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                  jsonSchemaExamples: [null],
                }),
                stockStatuses: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description: 'Stock statuses.',
                    jsonSchemaExamples: [null],
                  }),
                ),
              }).annotate({
                description:
                  'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
              }),
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Rule ID.',
                jsonSchemaExamples: [0],
              }),
              percentualModifier: Schema.Number.annotate({
                description: 'Percentual modifier.',
                jsonSchemaExamples: [0],
              }),
            }).annotate({ description: 'Object containing a price table rule.' }),
          ).annotate({ description: 'Array of rules for the price table.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetpriceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPricesItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          basePrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))).annotate({
            description:
              'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
          }),
          costPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(35))).annotate({
            description:
              'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
          }),
          fixedPrices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                dateRange: Schema.optionalKey(
                  Schema.Struct({
                    from: Schema.String.annotate({
                      description: 'Start date of the price.',
                      jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                    }),
                    to: Schema.String.annotate({
                      description: 'End date of the price.',
                      jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                    }),
                  }).annotate({
                    description: 'Period of time when the fixed price will be applied to the SKU.',
                  }),
                ),
                listPrice: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'SKU List Fixed Price.',
                    jsonSchemaExamples: [50.5],
                  }),
                ),
                minQuantity: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Minimum quantity of the SKU for the fixed price to be applied.',
                  jsonSchemaExamples: [2],
                }),
                tradePolicyId: Schema.String.annotate({
                  description: 'Trade policy name or ID that will have the fixed price configured.',
                  jsonSchemaExamples: ['1'],
                }),
                value: Schema.Number.annotate({
                  description: 'Fixed price value.',
                  jsonSchemaExamples: [50.5],
                }),
              }).annotate({
                description: "Array with general information about the SKU's fixed prices.",
              }),
            ),
          ),
          listPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(50))).annotate({
            description: "SKU's suggested selling price.",
          }),
          markup: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdComputedPriceTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryIds: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          brandId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
          quantity: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetcomputedpriceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FixedPriceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FixedPriceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['priceTableA'] }),
          body: Schema.Array(
            Schema.Struct({
              dateRange: Schema.optionalKey(
                Schema.Struct({
                  from: Schema.String.annotate({
                    description: 'Start date of the price.',
                    jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                  }),
                  to: Schema.String.annotate({
                    description: 'End date of the price.',
                    jsonSchemaExamples: ['2021-12-30T22:00:00-04:00'],
                  }),
                }).annotate({
                  description: 'Period of time when the fixed price will be applied to the SKU.',
                }),
              ),
              listPrice: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'SKU List Fixed Price.',
                  jsonSchemaExamples: [50.5],
                }),
              ),
              minQuantity: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The minimum SKU quantity for the fixed price to be applied.',
                jsonSchemaExamples: [2],
              }),
              value: Schema.Number.annotate({
                description: 'Fixed price value.',
                jsonSchemaExamples: [50.5],
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingTables: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ description: 'Price table name.' })).annotate({
          description: 'Array of price tables.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
