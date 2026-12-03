import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchInputPublicCampaignBatchUpdateItemSchema,
  BatchInputPublicCampaignDeleteInputSchema,
  BatchInputPublicCampaignInputSchema,
  BatchResponsePublicCampaignSchema,
  BatchResponsePublicCampaignWithAssetsSchema,
  CollectionResponseContactReferenceForwardPagingSchema,
  CollectionResponsePublicCampaignAssetForwardPagingSchema,
  CollectionResponseStringNoPagingSchema,
  CollectionResponseWithTotalPublicCampaignSchema,
  MetricsCountersSchema,
  PublicBudgetItemSchema,
  PublicBudgetTotalsSchema,
  PublicCampaignCloneInputSchema,
  PublicCampaignCloneResponseSchema,
  PublicCampaignInputSchema,
  PublicCampaignReadInputSchema,
  PublicCampaignSchema,
  PublicCampaignWithAssetsSchema,
  PublicSpendItemSchema,
  RevenueAttributionAggregateSchema,
} from '../components'

export const getMarketingCampaigns202609 = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09',
    tags: ['Basic'],
    summary: 'Retrieve campaigns',
    description:
      'Retrieve a page of marketing campaigns from your HubSpot account. This endpoint allows you to sort, filter, and paginate through campaigns, making it useful for managing and analyzing your marketing efforts.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      properties: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(CollectionResponseWithTotalPublicCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609 = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09',
    tags: ['Basic'],
    summary: 'Create a campaign',
    description:
      "Create a campaign with the specified properties and receive a copy of the object, including its ID. Read-only and non-existent properties will result in a 400 error. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(PublicCampaignInputSchema)
  .output(PublicCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609AssetTypes = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/asset-types',
    tags: ['Assets'],
    summary: 'Retrieve asset types',
    description:
      'List all supported campaign asset types. This endpoint allows you to retrieve a list of asset types that can be used in campaigns, which is useful for understanding the available options when creating or managing campaign assets.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponseStringNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609BatchArchive = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09/batch/archive',
    tags: ['Batch'],
    summary: 'Batch archive campaigns',
    description:
      'Delete a batch of campaigns using their identifiers. This endpoint allows you to efficiently remove multiple campaigns at once, streamlining the process of managing campaign data. It is particularly useful for cleaning up outdated or unnecessary campaigns in bulk.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputPublicCampaignDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609BatchCreate = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09/batch/create',
    tags: ['Batch'],
    summary: 'Batch create campaigns',
    description:
      "Create a batch of marketing campaigns with specified properties. This endpoint allows for the creation of multiple campaigns in a single request. Note that the 'hs_goal' property is deprecated and will be ignored if included in the request.",
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputPublicCampaignInputSchema)
  .output(BatchResponsePublicCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609BatchRead = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09/batch/read',
    tags: ['Batch'],
    summary: 'Batch retrieve campaigns',
    description:
      'Retrieve a batch of campaigns using specified parameters. This endpoint allows you to filter campaigns by date range and select specific properties to include in the response. It is useful for obtaining detailed information about multiple campaigns at once.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      properties: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      inputs: v.pipe(
        v.array(PublicCampaignReadInputSchema),
        v.description(
          'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(BatchResponsePublicCampaignWithAssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609BatchUpdate = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09/batch/update',
    tags: ['Batch'],
    summary: 'Batch update campaigns',
    description:
      "Update a batch of campaigns with the specified properties. This endpoint allows you to modify multiple campaigns in a single request. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
    successDescription: 'successful operation',
  })
  .input(BatchInputPublicCampaignBatchUpdateItemSchema)
  .output(BatchResponsePublicCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609Clone = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09/clone',
    tags: ['Advanced'],
    summary: 'Clone a campaign',
    description:
      'Clone a campaign identified by sourceCampaignGuid in the request body. The cloned campaign will have its own GUID and the provided properties. Asset cloning is performed asynchronously. Use the clone-status endpoint to check progress.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(PublicCampaignCloneInputSchema)
  .output(PublicCampaignCloneResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CloneAssetTypes = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/clone/asset-types',
    tags: ['Assets'],
    summary: 'Retrieve cloneable asset types',
    description:
      'List the portal-wide asset types that can be cloned in a campaign clone operation.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponseStringNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CloneCampaignGuidStatus = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/clone/{campaignGuid}/status',
    tags: ['Basic'],
    summary: 'Retrieve clone status',
    description:
      'Check the status of an asynchronous campaign clone operation. The campaignGuid path parameter should be the GUID of the new campaign returned by the clone endpoint.',
    successDescription: 'successful operation',
  })
  .input(v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(PublicCampaignCloneResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuid = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}',
    tags: ['Basic'],
    summary: 'Retrieve a campaign',
    description:
      "Retrieve details of a specific marketing campaign identified by its internal ID. This endpoint allows you to access campaign information and associated assets. It is useful for obtaining campaign data for analysis or reporting purposes. If the properties to be returned are not defined with the 'properties' query parameter, the response will include an empty properties map. ",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      properties: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(PublicCampaignWithAssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingCampaigns202609CampaignGuid = os
  .route({
    method: 'DELETE',
    path: '/marketing/campaigns/2026-09/{campaignGuid}',
    tags: ['Basic'],
    summary: 'Delete a campaign',
    description:
      'Delete a specified campaign from the system. This operation will remove the campaign identified by the given campaignGuid from your HubSpot account.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingCampaigns202609CampaignGuid = os
  .route({
    method: 'PATCH',
    path: '/marketing/campaigns/2026-09/{campaignGuid}',
    tags: ['Basic'],
    summary: 'Update a campaign',
    description:
      "Perform a partial update of a campaign identified by the specified ID. Provided property values will be overwritten. Read-only and non-existent properties will result in a 400 error. Property values can be cleared by passing an empty string. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuidAssetsAssetType = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}',
    tags: ['Assets'],
    summary: 'Retrieve assets',
    description:
      'List all assets of a specific campaign by asset type. This endpoint allows you to retrieve various assets associated with a campaign, filtered by the type of asset. It supports pagination to handle large sets of results.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(CollectionResponsePublicCampaignAssetForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId = os
  .route({
    method: 'PUT',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
    tags: ['Assets'],
    summary: 'Add asset',
    description:
      'Associate an asset with a specific campaign. This operation links an asset of a specified type and ID to a campaign identified by its unique campaignGuid. It is useful for organizing and managing campaign assets within HubSpot. \n\nIf an asset has just been created, a 400 error may appear in the response when trying to add the new asset. It is recommended to wait a few minutes before trying again. ',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId = os
  .route({
    method: 'DELETE',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
    tags: ['Assets'],
    summary: 'Remove asset',
    description:
      "Disassociate an asset from a specified campaign. This operation removes the link between the asset and the campaign, effectively detaching the asset from the campaign's context.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609CampaignGuidBudget = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/budget',
    tags: ['Budget'],
    summary: 'Add budget item',
    description:
      'Add a new budget item to the specified campaign. This endpoint allows you to associate financial allocations with a campaign, enabling better tracking and management of campaign budgets.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      amount: v.pipe(
        v.number(),
        v.description('The monetary value of the budget item, represented as a number.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing additional details about the budget item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the budget item. It is a string that identifies the budget item.',
        ),
        v.metadata({ examples: [null] }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the order or sequence of the budget item.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicBudgetItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuidBudgetTotals = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/budget/totals',
    tags: ['Budget'],
    summary: 'Retrieve budget details',
    description:
      'Retrieve detailed budget and spending information, including totals, for a specific marketing campaign. This endpoint provides insights into the financial aspects of a campaign, helping users to manage and analyze budget allocations and spending patterns effectively.',
    successDescription: 'successful operation',
  })
  .input(v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(PublicBudgetTotalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuidBudgetBudgetId = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    tags: ['Budget'],
    summary: 'Retrieve budget item',
    description:
      'Retrieve a specific budget item associated with a campaign using its unique budget ID. This endpoint is useful for accessing detailed information about a particular budget item within a campaign, allowing for review and analysis of budget allocations.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      budgetId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(PublicBudgetItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingCampaigns202609CampaignGuidBudgetBudgetId = os
  .route({
    method: 'PUT',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    tags: ['Budget'],
    summary: 'Update budget item',
    description:
      'Update a specific budget item by ID within a marketing campaign. This endpoint allows you to modify the details of a budget item associated with a campaign, identified by its unique campaignGuid and budgetId. Use this to adjust budget allocations or update budget-related information for a campaign.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      budgetId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      amount: v.pipe(
        v.number(),
        v.description('The monetary value of the budget item, represented as a number.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing additional details about the budget item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the budget item. It is a string that identifies the budget item.',
        ),
        v.metadata({ examples: [null] }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the order or sequence of the budget item.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicBudgetItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingCampaigns202609CampaignGuidBudgetBudgetId = os
  .route({
    method: 'DELETE',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    tags: ['Budget'],
    summary: 'Delete budget item',
    description:
      'Delete a specific budget item by its ID from a campaign. This operation is useful for removing budget allocations that are no longer needed or were added in error.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      budgetId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuidReportsContactsContactType = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/reports/contacts/{contactType}',
    tags: ['Reports'],
    summary: 'Retrieve contact IDs',
    description:
      'Fetch the list of contact IDs for the specified campaign and contact type. This endpoint allows you to retrieve contact information associated with a particular campaign, filtered by the type of contact. It supports pagination and date filtering to manage large sets of data effectively.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      contactType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(CollectionResponseContactReferenceForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuidReportsMetrics = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/reports/metrics',
    tags: ['Reports'],
    summary: 'Retrieve metrics',
    description:
      'Fetch the metrics of a specific marketing campaign using its unique identifier. This endpoint allows you to gather insights into campaign performance over a specified date range.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(MetricsCountersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuidReportsRevenue = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/reports/revenue',
    tags: ['Reports'],
    summary: 'Retrieve revenue report',
    description:
      'Fetch revenue attribution report data for a specific campaign. This endpoint allows you to retrieve detailed revenue attribution metrics, which can be filtered by attribution model and date range. This data is useful for analyzing the financial impact of marketing campaigns.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      attributionModel: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(RevenueAttributionAggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingCampaigns202609CampaignGuidSpend = os
  .route({
    method: 'POST',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/spend',
    tags: ['Spend'],
    summary: 'Create spend item',
    description:
      'Create a new campaign spend item for a specified campaign. This endpoint allows you to add financial details related to campaign expenditures, which can help in tracking and managing marketing budgets effectively.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      amount: v.pipe(
        v.number(),
        v.description('The monetary value of the spend item, represented as a number.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing additional details or context about the spend item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the spend item, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer indicating the order or sequence of the spend item within a list.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicSpendItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingCampaigns202609CampaignGuidSpendSpendId = os
  .route({
    method: 'GET',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    tags: ['Spend'],
    summary: 'Retrieve spend Item',
    description:
      'Retrieve a specific campaign spend item using its unique spendId. This endpoint allows you to access detailed information about a particular spend item associated with a campaign, which can be useful for tracking and managing campaign expenses.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      spendId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicSpendItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingCampaigns202609CampaignGuidSpendSpendId = os
  .route({
    method: 'PUT',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    tags: ['Spend'],
    summary: 'Update spend item',
    description:
      'Update a specific campaign spend item by its unique spendId. This operation allows you to modify the details of an existing spend item associated with a campaign, such as its amount or description.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      spendId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      amount: v.pipe(
        v.number(),
        v.description('The monetary value of the spend item, represented as a number.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing additional details or context about the spend item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the spend item, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer indicating the order or sequence of the spend item within a list.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicSpendItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingCampaigns202609CampaignGuidSpendSpendId = os
  .route({
    method: 'DELETE',
    path: '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    tags: ['Spend'],
    summary: 'Delete spend item',
    description:
      'Delete a specific campaign spend item by its ID. This operation is useful for managing and cleaning up spend records associated with a particular marketing campaign.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      spendId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
