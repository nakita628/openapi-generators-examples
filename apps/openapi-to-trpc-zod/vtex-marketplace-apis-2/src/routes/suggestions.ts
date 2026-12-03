import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        accountName: z.string().default('apiexamples'),
        q: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['new'] })
          .exactOptional(),
        seller: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['accepted'] })
          .exactOptional(),
        hasmapping: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        matcherid: z.string().default('vtex-matcher').exactOptional(),
        _from: z.int32().min(1).default(1).exactOptional(),
        _to: z.int32().min(1).default(50).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfiguration: t.procedure
    .input(z.object({ accountName: z.string().default('apiexamples') }))
    .output(
      z.object({
        MatchFlux: z
          .string()
          .meta({
            description:
              'This field determines the type of approval configuration applied to SKUs received from a seller.',
          })
          .exactOptional(),
        Matchers: z
          .array(z.any())
          .meta({
            description:
              'All Matchers configured on the marketplace, and their respective details.',
          })
          .exactOptional(),
        Rules: z.object({}).meta({ description: 'Items and products.' }).exactOptional(),
        Score: z
          .object({})
          .meta({
            description: 'Matcher scores for approving and rejecting SKUs received from sellers.',
          })
          .exactOptional(),
        SpecificationsMapping: z
          .array(z.any())
          .meta({ description: 'Mapping of product and SKU specifications, per seller.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfiguration: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        MatchFlux: z
          .string()
          .default('autoApprove')
          .meta({
            description:
              'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
          }),
        Matchers: z
          .array(MatcherSchema)
          .meta({
            description: 'Matchers for approving and rejecting SKUs received from sellers.',
          }),
        Score: ScoreSchema,
        SpecificationsMapping: z
          .array(
            z
              .string()
              .default(
                '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
              ),
          )
          .meta({ description: 'This attribute maps product and SKU specifications.' }),
      }),
    )
    .output(
      z
        .object({
          MatchFlux: z
            .string()
            .meta({
              description:
                "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
            })
            .exactOptional(),
          Matchers: z
            .object({
              Description: z
                .string()
                .meta({ description: 'The note inserted on the request body.' })
                .exactOptional(),
              IsActive: z
                .boolean()
                .meta({
                  description:
                    'Whether the matcher is active in the account (`true`), or not (`false`).',
                })
                .exactOptional(),
              MatcherId: z
                .string()
                .meta({
                  description:
                    "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
                })
                .exactOptional(),
              UpdatesNotificationEndpoint: z
                .string()
                .meta({
                  description:
                    "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
                })
                .exactOptional(),
              'hook-base-address': z
                .string()
                .meta({ description: "The given Matcher's URL." })
                .exactOptional(),
            })
            .meta({
              description:
                '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
            })
            .exactOptional(),
          Rules: z
            .object({
              Item: z
                .array(z.int().meta({ description: 'SKU ID.' }))
                .meta({ description: "SKUs' ID." })
                .exactOptional(),
              Product: z
                .array(z.string().meta({ description: 'Product name.' }))
                .meta({ description: "Product's name." })
                .exactOptional(),
            })
            .meta({ description: 'Items and products that belong to sellers.' })
            .exactOptional(),
          Score: z
            .object({
              Approve: z
                .int()
                .meta({ description: 'Score to approve SKUs sent by sellers.' })
                .exactOptional(),
              Reject: z
                .int()
                .meta({ description: 'Score to reject SKUs sent by sellers.' })
                .exactOptional(),
            })
            .meta({
              description:
                "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
              examples: [{ Approve: 80, Reject: 30 }],
            })
            .exactOptional(),
          SpecificationsMapping: z
            .object({
              Mapping: z
                .object({})
                .meta({
                  description:
                    'The attributes and values mapped between the marketplace and the seller.',
                })
                .exactOptional(),
              SellerId: z.string().meta({ description: 'The Seller ID.' }).exactOptional(),
            })
            .meta({
              description:
                "This attribute maps product and SKU's specifications between the marketplace and the seller.",
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfigurationAutoapprovalToggle: t.procedure
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
      }),
    )
    .output(
      z.object({
        Enabled: z
          .boolean()
          .meta({
            description:
              'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggle: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        Enabled: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
          }),
      }),
    )
    .output(
      z.object({
        Enabled: z
          .boolean()
          .meta({ description: 'If the auto-approve setting is active (`true`) or not (`false`).' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggleSellerSellerId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        Enabled: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfigurationSellerSellerId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationSellerSellerId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        mapping: z
          .object({})
          .nullable()
          .default({
            'Choose size': 'Size',
            'Choose type': 'Type',
            'Choose voltage': 'Voltage',
            'Choose volume': 'Volume',
          })
          .meta({
            description:
              'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
          }),
        matchFlux: z
          .string()
          .default('autoApprove')
          .meta({
            description:
              'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsMatchesActionActionName: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        actionName: z.string().default('newprodcut'),
        body: z.any(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        sellerSkuId: z.string().default('1234'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      z
        .looseObject({
          accountName: z.string().default('apiexamples'),
          sellerId: z.string().default('seller123'),
          sellerSkuId: z.string().default('1234'),
          AvailableQuantity: z.int32().meta({ description: '' }),
          BrandName: z
            .string()
            .meta({
              description:
                'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
            }),
          CategoryFullPath: z
            .string()
            .meta({
              description:
                "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
            }),
          EAN: z
            .string()
            .default('EAN10')
            .meta({ description: 'SKU reference code. Mandatory if the RefId is not informed.' }),
          Height: z.int().default(10).meta({ description: 'Height of the SKU.' }),
          Images: z
            .array(ImageSchema)
            .meta({ description: 'Array containing the URLs and names the SKU images.' }),
          Length: z.int().default(10).meta({ description: 'Length of the SKU.' }),
          MeasurementUnit: z
            .string()
            .meta({
              description:
                "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
            })
            .exactOptional(),
          Pricing: z
            .object({
              Currency: z.string().exactOptional(),
              CurrencySymbol: z.string().exactOptional(),
              SalePrice: z.int32().exactOptional(),
            })
            .meta({ description: '' }),
          ProductDescription: z
            .string()
            .meta({
              description:
                'Product Description containing the main information about the product (not the SKU).',
            }),
          ProductId: z
            .string()
            .default('1234')
            .meta({ description: "Product ID in seller's account." }),
          ProductName: z
            .string()
            .default('')
            .meta({
              description:
                'Name of the suggested product. This field has a limit of 150 characters.',
            }),
          ProductSpecifications: z
            .array(ProductSpecificationSchema)
            .meta({
              description: 'Array containing the names and values of the product specifications.',
            })
            .exactOptional(),
          RefId: z
            .string()
            .default('REF10')
            .meta({ description: 'SKU reference code. Mandotory if the EAN is not informed.' }),
          SellerId: z
            .string()
            .default('1')
            .meta({
              description:
                'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
            }),
          SellerStockKeepingUnitId: z
            .int32()
            .meta({ description: 'ID of the SKU registered in the seller.' })
            .exactOptional(),
          SkuName: z.string().meta({ description: 'Name of the suggested SKU.' }),
          SkuSpecifications: z
            .array(SkuSpecificationSchema)
            .meta({
              description: 'Array containing the names and values of the SKU specifications.',
            })
            .exactOptional(),
          UnitMultiplier: z
            .int32()
            .meta({
              description:
                "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
            })
            .exactOptional(),
          Weight: z.int().default(100).meta({ description: 'Weight of the SKU in grams.' }),
          Width: z.int().default(10).meta({ description: 'Width of the SKU.' }),
        })
        .refine((val) => ['Updated'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        sellerSkuId: z.string().default('1234'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersions: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        sellerskuid: z.string().default('1234'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersionsVersion: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        sellerskuid: z.string().default('1234'),
        version: z.string().default('09072021142808277'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        sellerskuid: z.string().default('1234'),
        version: z.string().default('09072021142808277'),
        matchid: z.string(),
        matchType: z
          .string()
          .default('itemMatch')
          .meta({
            description:
              "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
          }),
        matcherId: z
          .string()
          .default('vtex-matcher')
          .meta({
            description:
              "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
          }),
        product: ProductSchema.exactOptional(),
        productRef: z
          .string()
          .nullable()
          .default('')
          .meta({
            description:
              'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
          })
          .exactOptional(),
        score: z
          .string()
          .default('80')
          .meta({
            description:
              'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
          }),
        sku: SkuSchema.exactOptional(),
        skuRef: z
          .string()
          .nullable()
          .default('')
          .meta({
            description:
              'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
