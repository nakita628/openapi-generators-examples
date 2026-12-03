import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ImageSchema,
  MatcherSchema,
  ProductSchema,
  ProductSpecificationSchema,
  ScoreSchema,
  SkuSchema,
  SkuSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const suggestionsRouter = t.router({
  getSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['new'] })),
          seller: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['accepted'] })),
          hasmapping: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
          matcherid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('vtex-matcher'))),
          _from: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          _to: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MatchFlux: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field determines the type of approval configuration applied to SKUs received from a seller.',
            }),
          ),
          Matchers: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'All Matchers configured on the marketplace, and their respective details.',
            }),
          ),
          Rules: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Items and products.' }),
          ),
          Score: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Matcher scores for approving and rejecting SKUs received from sellers.',
            }),
          ),
          SpecificationsMapping: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Mapping of product and SKU specifications, per seller.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          MatchFlux: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('autoApprove')),
          ).annotate({
            description:
              'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
          }),
          Matchers: Schema.Array(MatcherSchema).annotate({
            description: 'Matchers for approving and rejecting SKUs received from sellers.',
          }),
          Score: ScoreSchema,
          SpecificationsMapping: Schema.Array(
            Schema.String.pipe(
              Schema.withDecodingDefault(
                Effect.succeed(
                  '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
                ),
              ),
            ),
          ).annotate({ description: 'This attribute maps product and SKU specifications.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MatchFlux: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
            }),
          ),
          Matchers: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The note inserted on the request body.' }),
              ),
              IsActive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the matcher is active in the account (`true`), or not (`false`).',
                }),
              ),
              MatcherId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
                }),
              ),
              UpdatesNotificationEndpoint: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
                }),
              ),
              'hook-base-address': Schema.optionalKey(
                Schema.String.annotate({ description: "The given Matcher's URL." }),
              ),
            }).annotate({
              description:
                '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
            }),
          ),
          Rules: Schema.optionalKey(
            Schema.Struct({
              Item: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
                ).annotate({ description: "SKUs' ID." }),
              ),
              Product: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ description: 'Product name.' })).annotate({
                  description: "Product's name.",
                }),
              ),
            }).annotate({ description: 'Items and products that belong to sellers.' }),
          ),
          Score: Schema.optionalKey(
            Schema.Struct({
              Approve: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Score to approve SKUs sent by sellers.',
                }),
              ),
              Reject: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Score to reject SKUs sent by sellers.',
                }),
              ),
            }).annotate({
              description:
                "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
              jsonSchemaExamples: [{ Approve: 80, Reject: 30 }],
            }),
          ),
          SpecificationsMapping: Schema.optionalKey(
            Schema.Struct({
              Mapping: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The attributes and values mapped between the marketplace and the seller.',
                }),
              ),
              SellerId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The Seller ID.' }),
              ),
            }).annotate({
              description:
                "This attribute maps product and SKU's specifications between the marketplace and the seller.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              MatchFlux: 'AutoApprove',
              Matchers: [
                {
                  Description: 'Note',
                  IsActive: true,
                  MatcherId: 'vtex-matcher',
                  UpdatesNotificationEndpoint: 'notification.endpoint',
                  'hook-base-address': 'http://simple-suggestion-matcher.vtex.com.br',
                },
              ],
              Rules: { Item: [1], Product: ['Shirt'] },
              Score: { Approve: 80, Reject: 30 },
              SpecificationsMapping: [{ Mapping: { Yellow: 'Light yellow' }, SellerId: 'Store1' }],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfigurationAutoapprovalToggle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          Enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the auto-approve setting is active (`true`) or not (`false`).',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggleSellerSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          Enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfigurationSellerSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationSellerSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          mapping: Schema.NullOr(Schema.Struct({}))
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed({
                  'Choose size': 'Size',
                  'Choose type': 'Type',
                  'Choose voltage': 'Voltage',
                  'Choose volume': 'Volume',
                }),
              ),
            )
            .annotate({
              description:
                'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
            }),
          matchFlux: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('autoApprove')),
          ).annotate({
            description:
              'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsMatchesActionActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          actionName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('newprodcut'))),
          body: Schema.Unknown,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          sellerSkuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            accountName: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('apiexamples')),
            ),
            sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
            sellerSkuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
            AvailableQuantity: Schema.Number.check(Schema.isInt32()).annotate({ description: '' }),
            BrandName: Schema.String.annotate({
              description:
                'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
            }),
            CategoryFullPath: Schema.String.annotate({
              description:
                "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
            }),
            EAN: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('EAN10'))).annotate({
              description: 'SKU reference code. Mandatory if the RefId is not informed.',
            }),
            Height: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
              .annotate({ description: 'Height of the SKU.' }),
            Images: Schema.Array(ImageSchema).annotate({
              description: 'Array containing the URLs and names the SKU images.',
            }),
            Length: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
              .annotate({ description: 'Length of the SKU.' }),
            MeasurementUnit: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
              }),
            ),
            Pricing: Schema.Struct({
              Currency: Schema.optionalKey(Schema.String),
              CurrencySymbol: Schema.optionalKey(Schema.String),
              SalePrice: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            }).annotate({ description: '' }),
            ProductDescription: Schema.String.annotate({
              description:
                'Product Description containing the main information about the product (not the SKU).',
            }),
            ProductId: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('1234')),
            ).annotate({ description: "Product ID in seller's account." }),
            ProductName: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('')),
            ).annotate({
              description:
                'Name of the suggested product. This field has a limit of 150 characters.',
            }),
            ProductSpecifications: Schema.optionalKey(
              Schema.Array(ProductSpecificationSchema).annotate({
                description: 'Array containing the names and values of the product specifications.',
              }),
            ),
            RefId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('REF10'))).annotate(
              { description: 'SKU reference code. Mandotory if the EAN is not informed.' },
            ),
            SellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
              description:
                'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
            }),
            SellerStockKeepingUnitId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'ID of the SKU registered in the seller.',
              }),
            ),
            SkuName: Schema.String.annotate({ description: 'Name of the suggested SKU.' }),
            SkuSpecifications: Schema.optionalKey(
              Schema.Array(SkuSpecificationSchema).annotate({
                description: 'Array containing the names and values of the SKU specifications.',
              }),
            ),
            UnitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
              }),
            ),
            Weight: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'Weight of the SKU in grams.' }),
            Width: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
              .annotate({ description: 'Width of the SKU.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['Updated'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          sellerSkuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          sellerskuid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          sellerskuid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
          version: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('09072021142808277')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          sellerskuid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))),
          version: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('09072021142808277')),
          ),
          matchid: Schema.String,
          matchType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('itemMatch')),
          ).annotate({
            description:
              "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
          }),
          matcherId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtex-matcher')),
          ).annotate({
            description:
              "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
          }),
          product: Schema.optionalKey(ProductSchema),
          productRef: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({
              description:
                'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
            }),
          score: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('80'))).annotate({
            description:
              'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
          }),
          sku: Schema.optionalKey(SkuSchema),
          skuRef: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({
              description:
                'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
