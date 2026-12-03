import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ImageSchema,
  MatcherSchema,
  ProductSchema,
  ProductSpecificationSchema,
  ScoreSchema,
  SkuSchema,
  SkuSpecificationSchema,
} from '../components'

export const getSuggestions = os
  .route({
    method: 'GET',
    path: '/suggestions',
    tags: ['Get Suggestions'],
    summary: 'Get all SKU suggestions',
    description:
      "This endpoint retrieves a list of all SKUs sent by the seller for the Marketplace's approval. Marketplace operators should use this endpoint whenever they want to check the full list of received SKUs and their  information. \n\nNote that all the information sent by the seller will be in the [content] object. All remaining information in this endpoint's response is given by the Matcher. \n\nMatcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
  })
  .input(
    type({
      accountName: type('string'),
      'q?': type('string'),
      'type?': type('string'),
      'seller?': type('string'),
      'status?': type('string'),
      'hasmapping?': type('string'),
      'matcherid?': type('string'),
      '_from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      '_to?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuggestionsConfiguration = os
  .route({
    method: 'GET',
    path: '/suggestions/configuration',
    tags: ['SKU Approval Settings'],
    summary: "Get Account's Approval Settings",
    description:
      "This endpoint retrieves the current approval settings of a marketplace's Received SKUs module. Its response includes: \n\n- `Score`: Matcher scores for approving and rejecting SKUs received from sellers. \n\n- `Matchers`: All Matchers configured on the marketplace, and their respective details. \n\n- `SpecificationsMapping`: Mapping of product and SKU specifications, per seller. \n\n- `MatchFlux`: This field determines the type of approval configuration applied to SKUs received from a seller. \n\nThe possible values include: \n\n-`default`, where the Matcher reviews the SKU, and approves it based on its score. \n\n-`manual`, for manual approvals through the Received SKU UI, or Match API. \n\n-`autoApprove`, for every SKU received from a given seller to be approved automatically, regardless of their Matcher Score.",
  })
  .input(type({ accountName: type('string') }))
  .output(
    type({
      'MatchFlux?': type('string').describe(
        'This field determines the type of approval configuration applied to SKUs received from a seller.',
      ),
      'Matchers?': type('unknown[]').describe(
        'All Matchers configured on the marketplace, and their respective details.',
      ),
      'Rules?': type({}).describe('Items and products.'),
      'Score?': type({}).describe(
        'Matcher scores for approving and rejecting SKUs received from sellers.',
      ),
      'SpecificationsMapping?': type('unknown[]').describe(
        'Mapping of product and SKU specifications, per seller.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSuggestionsConfiguration = os
  .route({
    method: 'PUT',
    path: '/suggestions/configuration',
    tags: ['SKU Approval Settings'],
    summary: "Save Account's Approval Settings",
    description:
      'Marketplaces use this endpoint to create or update approval settings on their Received SKUs module. \n\nThe request includes all the details necessary to implement the chosen approval settings.',
  })
  .input(
    type({
      accountName: type('string'),
      MatchFlux: type('string').describe(
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      ),
      Matchers: type(MatcherSchema)
        .array()
        .describe('Matchers for approving and rejecting SKUs received from sellers.'),
      Score: ScoreSchema,
      SpecificationsMapping: type('string[]').describe(
        'This attribute maps product and SKU specifications.',
      ),
    }),
  )
  .output(
    type({
      'MatchFlux?': type('string').describe(
        "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
      ),
      'Matchers?': type({
        'Description?': type('string').describe('The note inserted on the request body.'),
        'IsActive?': type('boolean').describe(
          'Whether the matcher is active in the account (`true`), or not (`false`).',
        ),
        'MatcherId?': type('string').describe(
          "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
        ),
        'UpdatesNotificationEndpoint?': type('string').describe(
          "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
        ),
        'hook-base-address?': type('string').describe("The given Matcher's URL."),
      }).describe(
        '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
      ),
      'Rules?': type({
        'Item?': type(type('number.integer').describe('SKU ID.')).array().describe("SKUs' ID."),
        'Product?': type(type('string').describe('Product name.'))
          .array()
          .describe("Product's name."),
      }).describe('Items and products that belong to sellers.'),
      'Score?': type({
        'Approve?': type('number.integer').describe('Score to approve SKUs sent by sellers.'),
        'Reject?': type('number.integer').describe('Score to reject SKUs sent by sellers.'),
      }).describe(
        "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
      ),
      'SpecificationsMapping?': type({
        'Mapping?': type({}).describe(
          'The attributes and values mapped between the marketplace and the seller.',
        ),
        'SellerId?': type('string').describe('The Seller ID.'),
      }).describe(
        "This attribute maps product and SKU's specifications between the marketplace and the seller.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuggestionsConfigurationAutoapprovalToggle = os
  .route({
    method: 'GET',
    path: '/suggestions/configuration/autoapproval/toggle',
    tags: ['SKU Approval Settings'],
    summary: 'Get autoApprove Status in Account Settings',
    description:
      'This endpoint can be used to check whether the autoapprove setting is active or not, for a specific seller. \n\nIf the response is `true`, the autoapprove setting is active. If the response is `false`, it is inactive.',
  })
  .input(type({ sellerId: type('string'), accountName: type('string') }))
  .output(
    type({
      'Enabled?': type('boolean').describe(
        'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSuggestionsConfigurationAutoapprovalToggle = os
  .route({
    method: 'PUT',
    path: '/suggestions/configuration/autoapproval/toggle',
    tags: ['SKU Approval Settings'],
    summary: "Activate autoApprove in Marketplace's Account",
    description:
      "This endpoint enables the autoapprove rule to a marketplace's whole Received SKUs module. Once enabling the rule, received SKUs will be automatically approved on your store, regardless of the seller. \n\n For the autoapprove rule to work as expected, the approval [Matcher score](https://help.vtex.com/en/tutorial/entendendo-a-pontuacao-do-vtex-matcher--tutorials_424) should be set up as 80 (default value), but you can configure a different number through the field `Score` in [Save Account's Approval Settings](https://developers.vtex.com/vtex-rest-api/reference/saveaccountconfig).",
  })
  .input(
    type({
      accountName: type('string'),
      Enabled: type('boolean').describe(
        'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
      ),
    }),
  )
  .output(
    type({
      'Enabled?': type('boolean').describe(
        'If the auto-approve setting is active (`true`) or not (`false`).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSuggestionsConfigurationAutoapprovalToggleSellerSellerId = os
  .route({
    method: 'PUT',
    path: '/suggestions/configuration/autoapproval/toggle/seller/{sellerId}',
    tags: ['SKU Approval Settings'],
    summary: 'Activate autoApprove Setting for a Seller',
    description:
      'This endpoint enables the auto approve setting to received SKUs from a specific seller. Be aware that once enabling the rule through this request, all received SKUs from that seller will be automatically approved on your store, regardless of the Matcher Score.',
  })
  .input(
    type({
      sellerId: type('string'),
      accountName: type('string'),
      Enabled: type('boolean').describe(
        'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuggestionsConfigurationSellerSellerId = os
  .route({
    method: 'GET',
    path: '/suggestions/configuration/seller/{sellerId}',
    tags: ['SKU Approval Settings'],
    summary: "Get Seller's Approval Settings",
    description:
      'This endpoint retrieves the current Received SKUs approval settings applied to a specific seller. Its response includes: \n\n- `sellerId`: A string that identifies the seller in the marketplace. \n\n- `accountId`: Marketplace’s account ID. \n\n- `accountName`: Marketplace’s account name. \n\n- `mapping`: Mapping of SKU and product Specifications. \n\n- `matchFlux`: This field determines the type of approval configuration applied to SKUs received  from a seller. \n\nThe possible values include:  \n\n-`default`, where the Matcher reviews the SKU, and approves it based on its score. \n\n-`manual`, for manual approvals through the Received SKU UI and Match API. \n\n-`autoApprove`, for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
  })
  .input(type({ sellerId: type('string'), accountName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSuggestionsConfigurationSellerSellerId = os
  .route({
    method: 'PUT',
    path: '/suggestions/configuration/seller/{sellerId}',
    tags: ['SKU Approval Settings'],
    summary: "Save Seller's Approval Settings",
    description:
      'Marketplaces use this endpoint to create or update approval settings to a specific seller, on the Received SKUs module. \n\nThe request includes all the details necessary to implement the chosen approval settings.',
  })
  .input(
    type({
      sellerId: type('string'),
      accountName: type('string'),
      mapping: type(type({}))
        .or('null')
        .describe(
          'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
        ),
      matchFlux: type('string').describe(
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSuggestionsMatchesActionActionName = os
  .route({
    method: 'PUT',
    path: '/suggestions/matches/action/{actionName}',
    tags: ['Match Received SKUs'],
    summary: 'Match Multiple Received SKUs',
    description:
      'This endpoint allows the user to bulk approve, deny, or associate received SKUs. In a single request, you can match up to 25 received SKUs from your sellers.\n\nThrough the `actionName` attribute you can select the operation you want to apply to the received SKU. \n\nActions include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `skuassociation`: associate the received SKU to an existing SKU. \n\n3. `productassociation`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU.',
  })
  .input(type({ actionName: type('string'), accountName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuggestionsSellerIdSellerSkuId = os
  .route({
    method: 'GET',
    path: '/suggestions/{sellerId}/{sellerSkuId}',
    tags: ['Get Suggestions'],
    summary: 'Get SKU Suggestion by ID',
    description:
      "This endpoint retrieves the data of a specific SKU sent by the seller, to the marketplace. Marketplaces or external matchers can call this endpoint when they want to check the information about a single SKU. \n\nNote that all the information sent by the seller will be in the [content] object. All remaining information in this endpoint's response is given by the Matcher. \n\nMatcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
  })
  .input(
    type({ sellerId: type('string'), sellerSkuId: type('string'), accountName: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSuggestionsSellerIdSellerSkuId = os
  .route({
    method: 'PUT',
    path: '/suggestions/{sellerId}/{sellerSkuId}',
    tags: ['Manage Suggestions'],
    summary: 'Send SKU Suggestion',
    description:
      "This request is used by the seller when it wants to suggest that one of their SKUs is sold in the marketplace.\n\nBefore using this request, the seller should always use the [Change Notification](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-get-seller-sku-notification) request in order to check if the SKU already exists in the marketplace. If it doesn't, then this is the next call in the SKU integration flow.\n\nIn the Send Suggestion request, the seller must send information about the SKU, such as the product and SKU name, the seller ID, and the image URL. All parameters are explained below. ",
  })
  .input(
    type({
      sellerId: type('string'),
      sellerSkuId: type('string'),
      accountName: type('string'),
      AvailableQuantity: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(''),
      BrandName: type('string').describe(
        'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
      ),
      CategoryFullPath: type('string').describe(
        "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
      ),
      EAN: type('string').describe('SKU reference code. Mandatory if the RefId is not informed.'),
      Height: type('number.integer').describe('Height of the SKU.'),
      Images: type(ImageSchema)
        .array()
        .describe('Array containing the URLs and names the SKU images.'),
      Length: type('number.integer').describe('Length of the SKU.'),
      'MeasurementUnit?': type('string').describe(
        "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
      ),
      Pricing: type({
        'Currency?': 'string',
        'CurrencySymbol?': 'string',
        'SalePrice?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }).describe(''),
      ProductDescription: type('string').describe(
        'Product Description containing the main information about the product (not the SKU).',
      ),
      ProductId: type('string').describe("Product ID in seller's account."),
      ProductName: type('string').describe(
        'Name of the suggested product. This field has a limit of 150 characters.',
      ),
      'ProductSpecifications?': type(ProductSpecificationSchema)
        .array()
        .describe('Array containing the names and values of the product specifications.'),
      RefId: type('string').describe('SKU reference code. Mandotory if the EAN is not informed.'),
      SellerId: type('string').describe(
        'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
      ),
      'SellerStockKeepingUnitId?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('ID of the SKU registered in the seller.'),
      SkuName: type('string').describe('Name of the suggested SKU.'),
      'SkuSpecifications?': type(SkuSpecificationSchema)
        .array()
        .describe('Array containing the names and values of the SKU specifications.'),
      'UnitMultiplier?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
      ),
      Weight: type('number.integer').describe('Weight of the SKU in grams.'),
      Width: type('number.integer').describe('Width of the SKU.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuggestionsSellerIdSellerSkuId = os
  .route({
    method: 'DELETE',
    path: '/suggestions/{sellerId}/{sellerSkuId}',
    tags: ['Manage Suggestions'],
    summary: 'Delete SKU Suggestion',
    description:
      'This endpoint deletes a chosen SKU suggestion. Only one SKU should be deleted per request. This request cannot be undone. A workaround to revert its action, is to send the suggestion again, through the Send Suggestion API.',
  })
  .input(
    type({ sellerId: type('string'), sellerSkuId: type('string'), accountName: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuggestionsSellerIdSellerskuidVersions = os
  .route({
    method: 'GET',
    path: '/suggestions/{sellerId}/{sellerskuid}/versions',
    tags: ['Get Versions'],
    summary: 'Get all Versions',
    description:
      "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. \n\nThis endpoint retrieves the data of *all* previous and latest versions of a specific SKU suggestion, sent by the seller. Whenever an SKU is updated, it is important to map previous versions, to compare and identify changes. \n\nThe response's object [latestversion] provides the information of the most recent version of that SKU suggestion.",
  })
  .input(
    type({ sellerId: type('string'), sellerskuid: type('string'), accountName: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuggestionsSellerIdSellerskuidVersionsVersion = os
  .route({
    method: 'GET',
    path: '/suggestions/{sellerId}/{sellerskuid}/versions/{version}',
    tags: ['Get Versions'],
    summary: 'Get Version by ID',
    description:
      "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. \n\nThis endpoint retrieves a specific *version* of a chosen SKU sent by the seller. Add the Seller's ID, Seller's SKU ID, and version ID in the path to detail your search.",
  })
  .input(
    type({
      sellerId: type('string'),
      sellerskuid: type('string'),
      version: type('string'),
      accountName: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid = os
  .route({
    method: 'PUT',
    path: '/suggestions/{sellerId}/{sellerskuid}/versions/{version}/matches/{matchid}',
    tags: ['Match Received SKUs'],
    summary: 'Match Received SKUs individually',
    description:
      "All SKUs sent from a seller to a marketplace must be reviewed and matched. Actions in the matching process are added in the request body through the [matchType] object. Match type actions include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
  })
  .input(
    type({
      sellerId: type('string'),
      sellerskuid: type('string'),
      version: type('string'),
      matchid: type('string'),
      accountName: type('string'),
      matchType: type('string').describe(
        "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      ),
      matcherId: type('string').describe(
        "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
      ),
      'product?': ProductSchema,
      'productRef?': type('string | null').describe(
        'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
      ),
      score: type('string').describe(
        'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
      ),
      'sku?': SkuSchema,
      'skuRef?': type('string | null').describe(
        'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
