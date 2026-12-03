import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        hasMigrated: z
          .boolean()
          .meta({
            description: 'Defines if the account has migrated to Pricing V2.',
            examples: [true],
          })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Defines if the account is active.', examples: [true] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalog: t.procedure
    .output(
      z.array(
        z.object({
          percentualModifier: z.int().meta({ description: 'Percentual modifier.' }).exactOptional(),
          rules: z
            .array(
              z
                .object({
                  context: z
                    .object({
                      brands: z
                        .record(z.string(), z.string().meta({ description: 'Brand ID.' }))
                        .meta({
                          description:
                            'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                        })
                        .exactOptional(),
                      categories: z
                        .record(z.string(), z.string().meta({ description: 'Category ID.' }))
                        .meta({
                          description:
                            'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                        })
                        .exactOptional(),
                      dateRange: z
                        .object({
                          from: z
                            .string()
                            .meta({
                              description:
                                'Date when rule will be activated. Date format: `RFC3339`.',
                            })
                            .exactOptional(),
                          to: z
                            .string()
                            .meta({
                              description:
                                'Date when the rule will be deactivated. Date format: `RFC3339`.',
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({ description: 'The rule will be active during this time range.' })
                        .exactOptional(),
                      internalCategories: z
                        .object({})
                        .nullable()
                        .meta({ description: 'Internal Categories.' })
                        .exactOptional(),
                      markupRange: z
                        .object({
                          from: z
                            .int()
                            .meta({
                              description:
                                'Item markup should be greater than or equal to this value.',
                            })
                            .exactOptional(),
                          to: z
                            .int()
                            .meta({
                              description:
                                'Item markup should be less than or equal to this value.',
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                        })
                        .exactOptional(),
                      stockStatuses: z
                        .object({})
                        .nullable()
                        .meta({ description: 'Stock statuses.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                    })
                    .exactOptional(),
                  id: z.number().meta({ description: 'Rule ID.' }).exactOptional(),
                })
                .meta({ description: 'Object containing a price table rule.' }),
            )
            .meta({ description: 'Array of rules for the price table.' })
            .exactOptional(),
          tradePolicyId: z
            .string()
            .meta({ description: 'Trade Policy ID (Price Table ID).' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalogPriceTableId: t.procedure
    .input(z.object({ priceTableId: z.string().meta({ examples: ['b2c'] }) }))
    .output(
      z.object({
        percentualModifier: z.int().meta({ description: 'Percentual modifier.' }).exactOptional(),
        rules: z
          .array(
            z
              .object({
                context: z
                  .object({
                    brands: z
                      .record(z.string(), z.string().meta({ description: 'Brand ID.' }))
                      .meta({
                        description:
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                      })
                      .exactOptional(),
                    categories: z
                      .record(z.string(), z.string().meta({ description: 'Category ID.' }))
                      .meta({
                        description:
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                      })
                      .exactOptional(),
                    dateRange: z
                      .object({
                        from: z
                          .string()
                          .meta({
                            description:
                              'Date when rule will be activated. Date format: `RFC3339`.',
                          })
                          .exactOptional(),
                        to: z
                          .string()
                          .meta({
                            description:
                              'Date when the rule will be deactivated. Date format: `RFC3339`.',
                          })
                          .exactOptional(),
                      })
                      .nullable()
                      .meta({ description: 'The rule will be active during this time range.' })
                      .exactOptional(),
                    internalCategories: z
                      .object({})
                      .nullable()
                      .meta({ description: 'Internal Categories.' })
                      .exactOptional(),
                    markupRange: z
                      .object({
                        from: z
                          .int()
                          .meta({
                            description:
                              'Item markup should be greater than or equal to this value.',
                          })
                          .exactOptional(),
                        to: z
                          .int()
                          .meta({
                            description: 'Item markup should be less than or equal to this value.',
                          })
                          .exactOptional(),
                      })
                      .nullable()
                      .meta({
                        description:
                          "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                      })
                      .exactOptional(),
                    stockStatuses: z
                      .object({})
                      .nullable()
                      .meta({ description: 'Stock statuses.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  })
                  .exactOptional(),
                id: z.number().meta({ description: 'Rule ID.' }).exactOptional(),
              })
              .meta({ description: 'Object containing a price table rule.' }),
          )
          .meta({ description: 'Array of rules for the price table.' })
          .exactOptional(),
        tradePolicyId: z
          .string()
          .meta({ description: 'Trade Policy ID (Price Table ID).' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPipelineCatalogPriceTableId: t.procedure
    .input(
      z.object({
        priceTableId: z.string(),
        rules: z
          .array(
            z
              .object({
                context: z
                  .object({
                    brands: z
                      .record(
                        z.string(),
                        z.string().meta({ description: 'Brand ID.', examples: ['421'] }),
                      )
                      .meta({
                        description:
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                      }),
                    categories: z
                      .record(
                        z.string(),
                        z.string().meta({ description: 'Category ID.', examples: ['209'] }),
                      )
                      .meta({
                        description:
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                      }),
                    dateRange: z
                      .object({
                        from: z
                          .string()
                          .meta({
                            description:
                              'Date when rule will be activated. Date format: `RFC3339`.',
                            examples: ['2019-10-23T19:00:00.000Z'],
                          }),
                        to: z
                          .string()
                          .meta({
                            description:
                              'Date when the rule will be deactivated. Date format: `RFC3339`.',
                            examples: ['2019-10-26T00:00:00.000Z'],
                          }),
                      })
                      .meta({ description: 'The rule will be active during this time range.' }),
                    internalCategories: z
                      .object({})
                      .nullable()
                      .meta({ description: 'Internal Categories.', examples: [null] })
                      .exactOptional(),
                    markupRange: z
                      .object({
                        from: z
                          .int()
                          .meta({
                            description:
                              'Item markup should be greater than or equal to this value.',
                            examples: [0],
                          }),
                        to: z
                          .int()
                          .meta({
                            description: 'Item markup should be less than or equal to this value.',
                            examples: [200],
                          }),
                      })
                      .nullable()
                      .meta({
                        description:
                          "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                        examples: [null],
                      }),
                    stockStatuses: z
                      .object({})
                      .nullable()
                      .meta({ description: 'Stock statuses.', examples: [null] })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  }),
                id: z.int().meta({ description: 'Rule ID.', examples: [0] }),
                percentualModifier: z
                  .number()
                  .meta({ description: 'Percentual modifier.', examples: [0] }),
              })
              .meta({ description: 'Object containing a price table rule.' }),
          )
          .meta({ description: 'Array of rules for the price table.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemId: t.procedure
    .input(z.object({ itemId: z.int().meta({ examples: [1] }) }))
    .output(GetpriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPricesItemId: t.procedure
    .input(
      z.object({
        itemId: z.int().meta({ examples: [1] }),
        basePrice: z
          .number()
          .default(100)
          .meta({
            description:
              'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
          }),
        costPrice: z
          .number()
          .default(35)
          .meta({
            description:
              'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
          })
          .exactOptional(),
        fixedPrices: z
          .array(
            z
              .object({
                dateRange: z
                  .object({
                    from: z
                      .string()
                      .meta({
                        description: 'Start date of the price.',
                        examples: ['2021-12-30T22:00:00-03:00'],
                      }),
                    to: z
                      .string()
                      .meta({
                        description: 'End date of the price.',
                        examples: ['2021-12-30T22:00:00-03:00'],
                      }),
                  })
                  .meta({
                    description: 'Period of time when the fixed price will be applied to the SKU.',
                  })
                  .exactOptional(),
                listPrice: z
                  .number()
                  .meta({ description: 'SKU List Fixed Price.', examples: [50.5] })
                  .exactOptional(),
                minQuantity: z
                  .int()
                  .meta({
                    description: 'Minimum quantity of the SKU for the fixed price to be applied.',
                    examples: [2],
                  }),
                tradePolicyId: z
                  .string()
                  .meta({
                    description:
                      'Trade policy name or ID that will have the fixed price configured.',
                    examples: ['1'],
                  }),
                value: z.number().meta({ description: 'Fixed price value.', examples: [50.5] }),
              })
              .meta({
                description: "Array with general information about the SKU's fixed prices.",
              }),
          )
          .exactOptional(),
        listPrice: z.number().default(50).meta({ description: "SKU's suggested selling price." }),
        markup: z
          .int()
          .default(30)
          .meta({
            description:
              'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemId: t.procedure
    .input(z.object({ itemId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdComputedPriceTableId: t.procedure
    .input(
      z.object({
        categoryIds: z.int().meta({ examples: [1] }),
        brandId: z.int().meta({ examples: [3] }),
        quantity: z.int().meta({ examples: [2] }),
        itemId: z.int().meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['gold'] }),
      }),
    )
    .output(GetcomputedpriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixed: t.procedure
    .input(z.object({ itemId: z.int().meta({ examples: [1] }) }))
    .output(z.array(FixedPriceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      z.object({
        itemId: z.int().meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['gold'] }),
      }),
    )
    .output(z.array(FixedPriceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      z.object({
        itemId: z.int().meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['priceTableA'] }),
        body: z.array(
          z.object({
            dateRange: z
              .object({
                from: z
                  .string()
                  .meta({
                    description: 'Start date of the price.',
                    examples: ['2021-12-30T22:00:00-03:00'],
                  }),
                to: z
                  .string()
                  .meta({
                    description: 'End date of the price.',
                    examples: ['2021-12-30T22:00:00-04:00'],
                  }),
              })
              .meta({
                description: 'Period of time when the fixed price will be applied to the SKU.',
              })
              .exactOptional(),
            listPrice: z
              .number()
              .meta({ description: 'SKU List Fixed Price.', examples: [50.5] })
              .exactOptional(),
            minQuantity: z
              .int()
              .meta({
                description: 'The minimum SKU quantity for the fixed price to be applied.',
                examples: [2],
              }),
            value: z.number().meta({ description: 'Fixed price value.', examples: [50.5] }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      z.object({
        itemId: z.int().meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['gold'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingTables: t.procedure
    .output(
      z
        .array(z.string().meta({ description: 'Price table name.' }))
        .meta({ description: 'Array of price tables.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
