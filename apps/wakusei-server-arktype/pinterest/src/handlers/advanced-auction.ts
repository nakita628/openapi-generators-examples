import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdvancedAuctionItemsSchema,
  AdvancedAuctionItemsSubmitRecordSchema,
  AdvancedAuctionKeySchema,
  AdvancedAuctionProcessedItemsSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const postAdvancedAuctionItemsGet = os
  .route({
    method: 'POST',
    path: '/advanced_auction/items/get',
    tags: ['advanced_auction'],
    summary: 'Get item bid options (POST)',
    description:
      'Get the bid options for a batch of retail catalog items.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      catalog_id: PinterestLibIntegerFormatTypeSchema.describe(
        'Catalog id pertaining to the retail item',
      ),
      items: type(type(AdvancedAuctionKeySchema).array())
        .and(type('1 <= unknown[] <= 10000'))
        .describe('A list of retail catalog items to fetch bid options for'),
    }),
  )
  .output(AdvancedAuctionItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdvancedAuctionItemsSubmit = os
  .route({
    method: 'POST',
    path: '/advanced_auction/items/submit',
    tags: ['advanced_auction'],
    summary: 'Operate on item level bid options',
    description:
      'This endpoint supports multiple operations on a set of one or more bid options (bid price and bid adjustments for targeting categories) for retail catalog items. These advanced auction settings are applied in campaigns using objective_type `CATALOG_SALES` and ad groups using bid_strategy_type `MAX_BID`.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/modify-items-in-batch/) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      catalog_id: PinterestLibIntegerFormatTypeSchema.describe(
        'Catalog id pertaining to all items',
      ),
      items: type(type(AdvancedAuctionItemsSubmitRecordSchema).array())
        .and(type('1 <= unknown[] <= 10000'))
        .describe('Array of item bid option operations'),
    }),
  )
  .output(AdvancedAuctionProcessedItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
