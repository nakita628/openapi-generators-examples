import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FixedPriceSchema,
  GetcomputedpriceSchema,
  GetpriceSchema,
  PricingConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricingConfig: t.procedure.output(PricingConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPricingMigration: t.procedure
    .output(
      v.partial(
        v.object({
          hasMigrated: v.pipe(
            v.boolean(),
            v.description('Defines if the account has migrated to Pricing V2.'),
            v.metadata({ examples: [true] }),
          ),
          isActive: v.pipe(
            v.boolean(),
            v.description('Defines if the account is active.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalog: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            percentualModifier: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Percentual modifier.'),
            ),
            rules: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      context: v.pipe(
                        v.partial(
                          v.object({
                            brands: v.pipe(
                              v.record(v.string(), v.pipe(v.string(), v.description('Brand ID.'))),
                              v.description(
                                'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                              ),
                            ),
                            categories: v.pipe(
                              v.record(
                                v.string(),
                                v.pipe(v.string(), v.description('Category ID.')),
                              ),
                              v.description(
                                'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                              ),
                            ),
                            dateRange: v.pipe(
                              v.nullable(
                                v.partial(
                                  v.object({
                                    from: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Date when rule will be activated. Date format: `RFC3339`.',
                                      ),
                                    ),
                                    to: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('The rule will be active during this time range.'),
                            ),
                            internalCategories: v.pipe(
                              v.nullable(v.object({})),
                              v.description('Internal Categories.'),
                            ),
                            markupRange: v.pipe(
                              v.nullable(
                                v.partial(
                                  v.object({
                                    from: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Item markup should be greater than or equal to this value.',
                                      ),
                                    ),
                                    to: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Item markup should be less than or equal to this value.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                              ),
                            ),
                            stockStatuses: v.pipe(
                              v.nullable(v.object({})),
                              v.description('Stock statuses.'),
                            ),
                          }),
                        ),
                        v.description(
                          'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                        ),
                      ),
                      id: v.pipe(v.number(), v.description('Rule ID.')),
                    }),
                  ),
                  v.description('Object containing a price table rule.'),
                ),
              ),
              v.description('Array of rules for the price table.'),
            ),
            tradePolicyId: v.pipe(v.string(), v.description('Trade Policy ID (Price Table ID).')),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalogPriceTableId: t.procedure
    .input(v.object({ priceTableId: v.pipe(v.string(), v.metadata({ examples: ['b2c'] })) }))
    .output(
      v.partial(
        v.object({
          percentualModifier: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Percentual modifier.'),
          ),
          rules: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    context: v.pipe(
                      v.partial(
                        v.object({
                          brands: v.pipe(
                            v.record(v.string(), v.pipe(v.string(), v.description('Brand ID.'))),
                            v.description(
                              'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                            ),
                          ),
                          categories: v.pipe(
                            v.record(v.string(), v.pipe(v.string(), v.description('Category ID.'))),
                            v.description(
                              'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                            ),
                          ),
                          dateRange: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  from: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Date when rule will be activated. Date format: `RFC3339`.',
                                    ),
                                  ),
                                  to: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description('The rule will be active during this time range.'),
                          ),
                          internalCategories: v.pipe(
                            v.nullable(v.object({})),
                            v.description('Internal Categories.'),
                          ),
                          markupRange: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  from: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Item markup should be greater than or equal to this value.',
                                    ),
                                  ),
                                  to: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Item markup should be less than or equal to this value.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                            ),
                          ),
                          stockStatuses: v.pipe(
                            v.nullable(v.object({})),
                            v.description('Stock statuses.'),
                          ),
                        }),
                      ),
                      v.description(
                        'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                      ),
                    ),
                    id: v.pipe(v.number(), v.description('Rule ID.')),
                  }),
                ),
                v.description('Object containing a price table rule.'),
              ),
            ),
            v.description('Array of rules for the price table.'),
          ),
          tradePolicyId: v.pipe(v.string(), v.description('Trade Policy ID (Price Table ID).')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPipelineCatalogPriceTableId: t.procedure
    .input(
      v.object({
        priceTableId: v.string(),
        rules: v.pipe(
          v.array(
            v.pipe(
              v.object({
                context: v.pipe(
                  v.object({
                    brands: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.string(),
                          v.description('Brand ID.'),
                          v.metadata({ examples: ['421'] }),
                        ),
                      ),
                      v.description(
                        'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                      ),
                    ),
                    categories: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.string(),
                          v.description('Category ID.'),
                          v.metadata({ examples: ['209'] }),
                        ),
                      ),
                      v.description(
                        'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                      ),
                    ),
                    dateRange: v.pipe(
                      v.object({
                        from: v.pipe(
                          v.string(),
                          v.description(
                            'Date when rule will be activated. Date format: `RFC3339`.',
                          ),
                          v.metadata({ examples: ['2019-10-23T19:00:00.000Z'] }),
                        ),
                        to: v.pipe(
                          v.string(),
                          v.description(
                            'Date when the rule will be deactivated. Date format: `RFC3339`.',
                          ),
                          v.metadata({ examples: ['2019-10-26T00:00:00.000Z'] }),
                        ),
                      }),
                      v.description('The rule will be active during this time range.'),
                    ),
                    internalCategories: v.optional(
                      v.pipe(
                        v.nullable(v.object({})),
                        v.description('Internal Categories.'),
                        v.metadata({ examples: [null] }),
                      ),
                    ),
                    markupRange: v.pipe(
                      v.nullable(
                        v.object({
                          from: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Item markup should be greater than or equal to this value.',
                            ),
                            v.metadata({ examples: [0] }),
                          ),
                          to: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Item markup should be less than or equal to this value.',
                            ),
                            v.metadata({ examples: [200] }),
                          ),
                        }),
                      ),
                      v.description(
                        "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    stockStatuses: v.optional(
                      v.pipe(
                        v.nullable(v.object({})),
                        v.description('Stock statuses.'),
                        v.metadata({ examples: [null] }),
                      ),
                    ),
                  }),
                  v.description(
                    'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  ),
                ),
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Rule ID.'),
                  v.metadata({ examples: [0] }),
                ),
                percentualModifier: v.pipe(
                  v.number(),
                  v.description('Percentual modifier.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
              v.description('Object containing a price table rule.'),
            ),
          ),
          v.description('Array of rules for the price table.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemId: t.procedure
    .input(
      v.object({ itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })) }),
    )
    .output(GetpriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPricesItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        basePrice: v.pipe(
          v.optional(v.number(), 100),
          v.description(
            'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
          ),
        ),
        costPrice: v.pipe(
          v.optional(v.number(), 35),
          v.description(
            'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
          ),
        ),
        fixedPrices: v.optional(
          v.array(
            v.pipe(
              v.object({
                dateRange: v.optional(
                  v.pipe(
                    v.object({
                      from: v.pipe(
                        v.string(),
                        v.description('Start date of the price.'),
                        v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                      ),
                      to: v.pipe(
                        v.string(),
                        v.description('End date of the price.'),
                        v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                      ),
                    }),
                    v.description(
                      'Period of time when the fixed price will be applied to the SKU.',
                    ),
                  ),
                ),
                listPrice: v.optional(
                  v.pipe(
                    v.number(),
                    v.description('SKU List Fixed Price.'),
                    v.metadata({ examples: [50.5] }),
                  ),
                ),
                minQuantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Minimum quantity of the SKU for the fixed price to be applied.'),
                  v.metadata({ examples: [2] }),
                ),
                tradePolicyId: v.pipe(
                  v.string(),
                  v.description(
                    'Trade policy name or ID that will have the fixed price configured.',
                  ),
                  v.metadata({ examples: ['1'] }),
                ),
                value: v.pipe(
                  v.number(),
                  v.description('Fixed price value.'),
                  v.metadata({ examples: [50.5] }),
                ),
              }),
              v.description("Array with general information about the SKU's fixed prices."),
            ),
          ),
        ),
        listPrice: v.pipe(
          v.optional(v.number(), 50),
          v.description("SKU's suggested selling price."),
        ),
        markup: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 30),
          v.description(
            'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemId: t.procedure
    .input(
      v.object({ itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdComputedPriceTableId: t.procedure
    .input(
      v.object({
        categoryIds: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        brandId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
        quantity: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    )
    .output(GetcomputedpriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixed: t.procedure
    .input(
      v.object({ itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })) }),
    )
    .output(v.array(FixedPriceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    )
    .output(v.array(FixedPriceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['priceTableA'] })),
        body: v.array(
          v.object({
            dateRange: v.optional(
              v.pipe(
                v.object({
                  from: v.pipe(
                    v.string(),
                    v.description('Start date of the price.'),
                    v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                  ),
                  to: v.pipe(
                    v.string(),
                    v.description('End date of the price.'),
                    v.metadata({ examples: ['2021-12-30T22:00:00-04:00'] }),
                  ),
                }),
                v.description('Period of time when the fixed price will be applied to the SKU.'),
              ),
            ),
            listPrice: v.optional(
              v.pipe(
                v.number(),
                v.description('SKU List Fixed Price.'),
                v.metadata({ examples: [50.5] }),
              ),
            ),
            minQuantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The minimum SKU quantity for the fixed price to be applied.'),
              v.metadata({ examples: [2] }),
            ),
            value: v.pipe(
              v.number(),
              v.description('Fixed price value.'),
              v.metadata({ examples: [50.5] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingTables: t.procedure
    .output(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Price table name.'))),
        v.description('Array of price tables.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
