import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { GetpriceSchema } from './components'

export const contract = {
  getPricingConfig: oc.route({
    method: 'GET',
    path: '/pricing/config',
    tags: ['Pricing Configuration'],
    summary: 'Get Pricing Configuration',
    description:
      'Retrieves Pricing Configuration.\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "hasMigrated": true,\r\n    "migrationStatus": "Completed",\r\n    "defaultMarkup": 100,\r\n    "priceVariation": {\r\n        "upperLimit": null,\r\n        "lowerLimit": null\r\n    },\r\n    "minimumMarkups": {\r\n        "1": 100,\r\n        "2": 90\r\n    },\r\n    "tradePolicyConfigs": [],\r\n    "sellersToOverride": [],\r\n    "hasPriceInheritance": false,\r\n    "priceInheritance": "never",\r\n    "hasOptionalBasePrice": false,\r\n    "blockAccount": false,\r\n    "blockedRoutes": null,\r\n    "priceTableSelectionStrategy": "first",\r\n    "priceTableLimit": null\r\n}\r\n```',
  }),
  getPricingMigration: oc.route({
    method: 'GET',
    path: '/pricing/migration',
    tags: ['Pricing Configuration'],
    summary: 'Get Pricing v2 Status',
    description:
      'Retrieves Pricing v2 Status. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "isActive": true,\r\n    "hasMigrated": true\r\n}\r\n```',
  }),
  getPricingPipelineCatalog: oc
    .route({
      method: 'GET',
      path: '/pricing/pipeline/catalog',
      tags: ['Price Tables'],
      summary: 'Get all price tables and their rules',
      description:
        'This method will retrieve all price tables and their rules.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "tradePolicyId": "2",\r\n        "rules": [\r\n            {\r\n                "id": 0,\r\n                "context": {\r\n                    "categories": {},\r\n                    "brands": {},\r\n                    "stockStatuses": null,\r\n                    "internalCategories": null,\r\n                    "markupRange": null,\r\n                    "dateRange": null\r\n                },\r\n                "percentualModifier": 20\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        "tradePolicyId": "b2c",\r\n        "rules": [\r\n            {\r\n                "id": 0,\r\n                "context": {\r\n                    "categories": {},\r\n                    "brands": {\r\n                        "2000009": "Whiskas"\r\n                    },\r\n                    "stockStatuses": null,\r\n                    "internalCategories": null,\r\n                    "markupRange": null,\r\n                    "dateRange": null\r\n                },\r\n                "percentualModifier": 15\r\n            }\r\n        ]\r\n    }\r\n]\r\n```',
    })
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
    ),
  getPricingPipelineCatalogPriceTableId: oc
    .route({
      method: 'GET',
      path: '/pricing/pipeline/catalog/{priceTableId}',
      tags: ['Price Tables'],
      summary: 'Get rules for a price table',
      description:
        'This method will retrieve the rules from a specific Price Table.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "tradePolicyId": "b2c",\r\n    "rules": [{\r\n        "id": 0,\r\n        "context": {\r\n            "categories": {},\r\n            "brands": {\r\n                "2000009": "Whiskas"\r\n            },\r\n            "stockStatuses": null,\r\n            "internalCategories": null,\r\n            "markupRange": null,\r\n            "dateRange": null\r\n        },\r\n        "percentualModifier": 15\r\n    }]\r\n}\r\n```',
    })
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
    ),
  putPricingPipelineCatalogPriceTableId: oc
    .route({
      method: 'PUT',
      path: '/pricing/pipeline/catalog/{priceTableId}',
      tags: ['Price Tables'],
      summary: 'Update rules for a price table',
      description:
        'This method will update the rules from a specific Price Table. It will delete all the rules from the requested Price Table and create new rules based on the content of the request.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "rules": [\r\n          {\r\n               "id": 1,\r\n               "context": {\r\n                    "categories": {\r\n                         "Category ID": "1",\r\n                         "Category Name": "Alimentação"\r\n                    },\r\n                    "brands": {\r\n                         "Brand ID": "2000002",\r\n                         "Brand Name": "Whiskas"\r\n                    },\r\n                    "markupRange": {\r\n                         "from": 0,\r\n                         "to": 200\r\n                    },\r\n                    "dateRange": {\r\n                         "from": "2022-01-23T19:00:00.000Z",\r\n                         "to": "2023-10-26T00:00:00.000Z"\r\n                    }\r\n               },\r\n               "percentualModifier": 0\r\n          }\r\n    ]\r\n}\r\n```',
      successStatus: 201,
    })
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
    ),
  getPricingPricesItemId: oc
    .route({
      method: 'GET',
      path: '/pricing/prices/{itemId}',
      tags: ['Prices and Fixed Prices'],
      summary: 'Get Price',
      description:
        'Retrieves price data given a specific SKU ID. Within the `fixedPrices` object, there might be a list of prices for specific Trade Policies and Minimium Quantities of the SKU. Fixed Prices may also be scheduled.\r\n\r\n ## Response body example\r\n\r\n```json\r\n{\r\n    "itemId": "1",\r\n    "listPrice": 50,\r\n    "costPrice": 90,\r\n    "markup": 30,\r\n    "basePrice": 117,\r\n    "fixedPrices": [\r\n        {\r\n            "tradePolicyId": "1",\r\n            "value": 50.5,\r\n            "listPrice": 50.5,\r\n            "minQuantity": 2,\r\n            "dateRange": {\r\n                "from": "2021-12-31T01:00:00Z",\r\n                "to": "2022-12-31T01:00:00Z"\r\n            }\r\n        },\r\n        {\r\n            "tradePolicyId": "2",\r\n            "value": 30,\r\n            "listPrice": 50,\r\n            "minQuantity": 2\r\n        }\r\n    ]\r\n}\r\n```',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(GetpriceSchema),
  putPricingPricesItemId: oc
    .route({
      method: 'PUT',
      path: '/pricing/prices/{itemId}',
      tags: ['Prices and Fixed Prices'],
      summary: 'Create or Update Base Price or Fixed Prices',
      description:
        'Creates or updates an SKU Base Price or Fixed Prices. The **base price** is the basic selling price of a product, it comprises the cost price and the markup wanted in the sale of the product. The **fixed price** is an optional price of the SKU for a specific trade policy with a specific minimum quantity to be activated.\r\n\r\n <p> You may optionally set a list price. Additionally, you may set either a cost price or a markup value. By defining either one of them, the other will be calculated to conform to the formula <code>costPrice * (1 + markup) = basePrice</code>.</p> <h2>Request body example</h2>\r\n\r\n```json\r\n{\r\n    "markup": 30,\r\n    "basePrice": 100,\r\n    "listPrice": 35,\r\n    "fixedPrices": [\r\n        {\r\n            "tradePolicyId": "1",\r\n            "value": 31,\r\n            "listPrice": 32,\r\n            "minQuantity": 1,\r\n            "dateRange": {\r\n                "from": "2022-05-21T22:00:00Z",\r\n                "to": "2023-05-28T22:00:00Z"\r\n            }\r\n        },\r\n        {\r\n            "tradePolicyId": "1",\r\n            "value": 31.5,\r\n            "listPrice": 33,\r\n            "minQuantity": 2\r\n        }\r\n    ]\r\n}\r\n```',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        basePrice: v.pipe(
          v.optional(v.number(), 100),
          v.description(
            'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
          ),
        ),
        costPrice: v.optional(
          v.pipe(
            v.optional(v.number(), 35),
            v.description(
              'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
            ),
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
    ),
  deletePricingPricesItemId: oc
    .route({
      method: 'DELETE',
      path: '/pricing/prices/{itemId}',
      tags: ['Prices and Fixed Prices'],
      summary: 'Delete Price',
      description:
        'Deletes the Base Price and all available Fixed Prices for an SKU in all trade policies.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getPricingPricesItemIdComputedPriceTableId: oc
    .route({
      method: 'GET',
      path: '/pricing/prices/{itemId}/computed/{priceTableId}',
      tags: ['Prices and Fixed Prices'],
      summary: 'Get Computed Price by price table or trade policy',
      description:
        'Gets the Computed Price, which is the price after all the steps in the Pricing pipeline, for an SKU in a specific price table or trade policy. \r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "tradePolicyId": "1",\r\n    "listPrice": 30,\r\n    "costPrice": 76.92,\r\n    "sellingPrice": 18.9,\r\n    "priceValidUntil": "2018-12-20T18:12:14Z"\r\n}\r\n```',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
        categoryIds: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        brandId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [3] }),
        ),
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
  getPricingPricesItemIdFixed: oc
    .route({
      method: 'GET',
      path: '/pricing/prices/{itemId}/fixed',
      tags: ['Prices and Fixed Prices'],
      summary: 'Get Fixed Prices',
      description:
        'The **fixed price** is an optional price of the SKU for a specific trade policy with a specific minimum quantity to be activated. This method retrieves an array of Fixed Prices for an SKU in a Trade Policy with Minimum Quantities.\r\n\r\n The default value for a Minimum Quantity is `1`. This means a Fixed Price will be valid for a SKU in a Trade Policy for orders containing the specified number of Minimum Quantity or above, unless a higher Minimum Quantity is specified.\r\n\r\n Fixed prices may, optionally, be scheduled. If so, these objects will contain the `dateRange` object with `from` and `to` properties, indicating the start and end time of the scheduled fixed price in the RFC3339 timestamp format (`YYYY-MM-DDT23:59:60Z`).\r\n\r\n Note that the \'Z\', at the end, represents the UTC time (GMT+00:00). If it was in GMT-03:00, for example, it would be (`YYYY-MM-DDT23:59:60-03:00`).\r\n\r\n ## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "tradePolicyId": "6",\r\n        "value": 20.9,\r\n        "listPrice": 22.9,\r\n        "minQuantity": 1,\r\n        "dateRange": {\r\n            "from": "2021-12-30T22:00:00-03:00",\r\n            "to": "2021-12-30T22:00:00-03:00"\r\n        }\r\n    },\r\n    {\r\n        "tradePolicyId": "1",\r\n        "value": 18.9,\r\n        "listPrice": null,\r\n        "minQuantity": 1,\r\n        "dateRange": {\r\n            "from": "2021-12-30T22:00:00-03:00",\r\n            "to": "2021-12-30T22:00:00-03:00"\r\n        }\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getPricingPricesItemIdFixedPriceTableId: oc
    .route({
      method: 'GET',
      path: '/pricing/prices/{itemId}/fixed/{priceTableId}',
      tags: ['Prices and Fixed Prices'],
      summary: 'Get Fixed Prices on a price table or trade policy',
      description:
        'Retrieves all Fixed Prices on a price table or trade policy. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "tradePolicyId": "6",\r\n        "value": 20.9,\r\n        "listPrice": 22.9,\r\n        "minQuantity": 1,\r\n        "dateRange": {\r\n            "from": "2021-12-30T22:00:00-03:00",\r\n            "to": "2021-12-30T22:00:00-04:00"\r\n        }\r\n    },\r\n    {\r\n        "tradePolicyId": "1",\r\n        "value": 18.9,\r\n        "listPrice": null,\r\n        "minQuantity": 1\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    ),
  postPricingPricesItemIdFixedPriceTableId: oc
    .route({
      method: 'POST',
      path: '/pricing/prices/{itemId}/fixed/{priceTableId}',
      tags: ['Prices and Fixed Prices'],
      summary: 'Create or Update Fixed Prices on a price table or trade policy',
      description:
        'Creates or updates the fixed prices of an SKU for a specific price table or trade policy. You can add one or multiple fixed prices per SKU.\r\n\r\n ## Request body example\r\n\r\n```json\r\n[\r\n  {\r\n    "value": 50.5,\r\n    "listPrice": 50.5,\r\n    "minQuantity": 2,\r\n    "dateRange": {\r\n      "from": "2021-12-30T22:00:00-03:00",\r\n      "to": "2021-12-30T22:00:00-04:00"\r\n    }\r\n  }\r\n]\r\n```',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['priceTableA'] })),
      }),
    ),
  deletePricingPricesItemIdFixedPriceTableId: oc
    .route({
      method: 'DELETE',
      path: '/pricing/prices/{itemId}/fixed/{priceTableId}',
      tags: ['Prices and Fixed Prices'],
      summary: 'Delete Fixed Prices on a price table or trade policy',
      description: 'Deletes all Fixed Prices of an SKU in a specific Price Table or Trade Policy.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    ),
  getPricingTables: oc
    .route({
      method: 'GET',
      path: '/pricing/tables',
      tags: ['Price Tables'],
      summary: 'List price tables',
      description:
        'This method will list all price tables.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    "1",\r\n    "2",\r\n    "3",\r\n    "b2c",\r\n    "b2b",\r\n    "gold"\r\n]\r\n```',
    })
    .output(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Price table name.'))),
        v.description('Array of price tables.'),
      ),
    ),
}
