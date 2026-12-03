import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        q: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['new'] }))),
        seller: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['accepted'] }))),
        hasmapping: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
        matcherid: v.optional(v.string(), 'vtex-matcher'),
        _from: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        _to: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          50,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfiguration: t.procedure
    .input(v.object({ accountName: v.optional(v.string(), 'apiexamples') }))
    .output(
      v.partial(
        v.object({
          MatchFlux: v.pipe(
            v.string(),
            v.description(
              'This field determines the type of approval configuration applied to SKUs received from a seller.',
            ),
          ),
          Matchers: v.pipe(
            v.array(v.any()),
            v.description(
              'All Matchers configured on the marketplace, and their respective details.',
            ),
          ),
          Rules: v.pipe(v.object({}), v.description('Items and products.')),
          Score: v.pipe(
            v.object({}),
            v.description('Matcher scores for approving and rejecting SKUs received from sellers.'),
          ),
          SpecificationsMapping: v.pipe(
            v.array(v.any()),
            v.description('Mapping of product and SKU specifications, per seller.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfiguration: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        MatchFlux: v.pipe(
          v.optional(v.string(), 'autoApprove'),
          v.description(
            'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
          ),
        ),
        Matchers: v.pipe(
          v.array(MatcherSchema),
          v.description('Matchers for approving and rejecting SKUs received from sellers.'),
        ),
        Score: ScoreSchema,
        SpecificationsMapping: v.pipe(
          v.array(
            v.optional(
              v.string(),
              '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
            ),
          ),
          v.description('This attribute maps product and SKU specifications.'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            MatchFlux: v.pipe(
              v.string(),
              v.description(
                "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
              ),
            ),
            Matchers: v.pipe(
              v.partial(
                v.object({
                  Description: v.pipe(
                    v.string(),
                    v.description('The note inserted on the request body.'),
                  ),
                  IsActive: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the matcher is active in the account (`true`), or not (`false`).',
                    ),
                  ),
                  MatcherId: v.pipe(
                    v.string(),
                    v.description(
                      "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
                    ),
                  ),
                  UpdatesNotificationEndpoint: v.pipe(
                    v.string(),
                    v.description(
                      "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
                    ),
                  ),
                  'hook-base-address': v.pipe(
                    v.string(),
                    v.description("The given Matcher's URL."),
                  ),
                }),
              ),
              v.description(
                '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
              ),
            ),
            Rules: v.pipe(
              v.partial(
                v.object({
                  Item: v.pipe(
                    v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.'))),
                    v.description("SKUs' ID."),
                  ),
                  Product: v.pipe(
                    v.array(v.pipe(v.string(), v.description('Product name.'))),
                    v.description("Product's name."),
                  ),
                }),
              ),
              v.description('Items and products that belong to sellers.'),
            ),
            Score: v.pipe(
              v.partial(
                v.object({
                  Approve: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Score to approve SKUs sent by sellers.'),
                  ),
                  Reject: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Score to reject SKUs sent by sellers.'),
                  ),
                }),
              ),
              v.description(
                "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
              ),
              v.metadata({ examples: [{ Approve: 80, Reject: 30 }] }),
            ),
            SpecificationsMapping: v.pipe(
              v.partial(
                v.object({
                  Mapping: v.pipe(
                    v.object({}),
                    v.description(
                      'The attributes and values mapped between the marketplace and the seller.',
                    ),
                  ),
                  SellerId: v.pipe(v.string(), v.description('The Seller ID.')),
                }),
              ),
              v.description(
                "This attribute maps product and SKU's specifications between the marketplace and the seller.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        accountName: v.optional(v.string(), 'apiexamples'),
      }),
    )
    .output(
      v.partial(
        v.object({
          Enabled: v.pipe(
            v.boolean(),
            v.description(
              'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggle: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        Enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Enabled: v.pipe(
            v.boolean(),
            v.description('If the auto-approve setting is active (`true`) or not (`false`).'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggleSellerSellerId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        Enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfigurationSellerSellerId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationSellerSellerId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        mapping: v.pipe(
          v.optional(v.nullable(v.object({})), {
            'Choose size': 'Size',
            'Choose type': 'Type',
            'Choose voltage': 'Voltage',
            'Choose volume': 'Volume',
          }),
          v.description(
            'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
          ),
        ),
        matchFlux: v.pipe(
          v.optional(v.string(), 'autoApprove'),
          v.description(
            'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsMatchesActionActionName: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        actionName: v.optional(v.string(), 'newprodcut'),
        body: v.any(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        sellerSkuId: v.optional(v.string(), '1234'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          accountName: v.optional(v.string(), 'apiexamples'),
          sellerId: v.optional(v.string(), 'seller123'),
          sellerSkuId: v.optional(v.string(), '1234'),
          AvailableQuantity: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(''),
          ),
          BrandName: v.pipe(
            v.string(),
            v.description(
              'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
            ),
          ),
          CategoryFullPath: v.pipe(
            v.string(),
            v.description(
              "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
            ),
          ),
          EAN: v.pipe(
            v.optional(v.string(), 'EAN10'),
            v.description('SKU reference code. Mandatory if the RefId is not informed.'),
          ),
          Height: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 10),
            v.description('Height of the SKU.'),
          ),
          Images: v.pipe(
            v.array(ImageSchema),
            v.description('Array containing the URLs and names the SKU images.'),
          ),
          Length: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 10),
            v.description('Length of the SKU.'),
          ),
          MeasurementUnit: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
              ),
            ),
          ),
          Pricing: v.pipe(
            v.partial(
              v.object({
                Currency: v.string(),
                CurrencySymbol: v.string(),
                SalePrice: v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              }),
            ),
            v.description(''),
          ),
          ProductDescription: v.pipe(
            v.string(),
            v.description(
              'Product Description containing the main information about the product (not the SKU).',
            ),
          ),
          ProductId: v.pipe(
            v.optional(v.string(), '1234'),
            v.description("Product ID in seller's account."),
          ),
          ProductName: v.pipe(
            v.optional(v.string(), ''),
            v.description(
              'Name of the suggested product. This field has a limit of 150 characters.',
            ),
          ),
          ProductSpecifications: v.optional(
            v.pipe(
              v.array(ProductSpecificationSchema),
              v.description('Array containing the names and values of the product specifications.'),
            ),
          ),
          RefId: v.pipe(
            v.optional(v.string(), 'REF10'),
            v.description('SKU reference code. Mandotory if the EAN is not informed.'),
          ),
          SellerId: v.pipe(
            v.optional(v.string(), '1'),
            v.description(
              'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
            ),
          ),
          SellerStockKeepingUnitId: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('ID of the SKU registered in the seller.'),
            ),
          ),
          SkuName: v.pipe(v.string(), v.description('Name of the suggested SKU.')),
          SkuSpecifications: v.optional(
            v.pipe(
              v.array(SkuSpecificationSchema),
              v.description('Array containing the names and values of the SKU specifications.'),
            ),
          ),
          UnitMultiplier: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
              ),
            ),
          ),
          Weight: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 100),
            v.description('Weight of the SKU in grams.'),
          ),
          Width: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 10),
            v.description('Width of the SKU.'),
          ),
        }),
        v.check((input) => ['Updated'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        sellerSkuId: v.optional(v.string(), '1234'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersions: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        sellerskuid: v.optional(v.string(), '1234'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersionsVersion: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        sellerskuid: v.optional(v.string(), '1234'),
        version: v.optional(v.string(), '09072021142808277'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        sellerskuid: v.optional(v.string(), '1234'),
        version: v.optional(v.string(), '09072021142808277'),
        matchid: v.string(),
        matchType: v.pipe(
          v.optional(v.string(), 'itemMatch'),
          v.description(
            "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
          ),
        ),
        matcherId: v.pipe(
          v.optional(v.string(), 'vtex-matcher'),
          v.description(
            "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
          ),
        ),
        product: v.optional(ProductSchema),
        productRef: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description(
            'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
          ),
        ),
        score: v.pipe(
          v.optional(v.string(), '80'),
          v.description(
            'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
          ),
        ),
        sku: v.optional(SkuSchema),
        skuRef: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description(
            'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
