import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdGroupPagedCollectionResponseSchema,
  AdGroupSchema,
  AdIdsSchema,
  AdPagedCollectionResponseSchema,
  AdReferencesSchema,
  AdSchema,
  AdsSchema,
  AmountSchema,
  BudgetRequestSchema,
  BulkAdResponseSchema,
  BulkAdUpdateResponseSchema,
  BulkAdUpdateStatusByListingIdResponseSchema,
  BulkAdUpdateStatusResponseSchema,
  BulkCreateAdsByInventoryReferenceResponseSchema,
  BulkCreateKeywordResponseSchema,
  BulkDeleteAdResponseSchema,
  BulkDeleteAdsByInventoryReferenceResponseSchema,
  BulkUpdateAdsByInventoryReferenceResponseSchema,
  BulkUpdateKeywordResponseSchema,
  CampaignPagedCollectionResponseSchema,
  CampaignSchema,
  CampaignsSchema,
  CreateAdRequestSchema,
  CreateAdsByInventoryReferenceRequestSchema,
  CreateCampaignRequestSchema,
  CreateKeywordRequestSchema,
  DeleteAdRequestSchema,
  DeleteAdsByInventoryReferenceRequestSchema,
  DynamicAdRatePreferenceSchema,
  FundingStrategySchema,
  KeywordPagedCollectionResponseSchema,
  KeywordRequestSchema,
  KeywordSchema,
  TargetedAdsPagedCollectionSchema,
  TargetedBidsPagedCollectionSchema,
  TargetedKeywordsPagedCollectionSchema,
  UpdateAdStatusByListingIdRequestSchema,
  UpdateAdStatusRequestSchema,
  UpdateKeywordByKeywordIdRequestSchema,
} from '../components'

export const getAdCampaign = os
  .route({
    method: 'GET',
    path: '/ad_campaign',
    tags: ['campaign'],
    description:
      "This method retrieves the details for all of the seller's defined campaigns. Request parameters can be used to retrieve a specific campaign, such as the campaign's name, the start and end date, the status, and the funding model (Cost Per Sale (CPS) or Cost Per Click (CPC). <p>You can filter the result set by a campaign name, end date range, start date range, or campaign status. You can also paginate the records returned from the result set using the <b>limit</b> query parameter, and control which records to return using the  <b>offset</b> parameter.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_name: v.optional(v.string()),
      campaign_status: v.optional(v.string()),
      end_date_range: v.optional(v.string()),
      funding_strategy: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
      start_date_range: v.optional(v.string()),
    }),
  )
  .output(CampaignPagedCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaign = os
  .route({
    method: 'POST',
    path: '/ad_campaign',
    tags: ['campaign'],
    description:
      'This method creates a Promoted Listings ad campaign. <p>A Promoted Listings <i>campaign</i> is the structure into which you place the ads or ad group for the listings you want to promote.</p>  <p>Identify the items you want to place into a campaign either by "key" or by "rule" as follows:</p> <ul><li><b>Rules-based campaigns</b> &ndash; A rules-based campaign adds items to the campaign according to the <i>criteria</i> you specify in your call to <b>createCampaign</b>. You can set the <b>autoSelectFutureInventory</b> request field to <code>true</code> so that after your campaign launches, eBay will regularly assess your new, revised, or newly-eligible listings to determine whether any should be added or removed from your campaign according to the rules you set. If there are, eBay will add or remove them automatically on a daily basis.</li> <li><b>Key-based campaigns</b> &ndash; Add items to an existing campaign using either listing ID values or Inventory Reference values: <ul><li>Add <b>listingId</b> values to an existing campaign by calling either <b>createAdByListingID</b> or <b>bulkCreateAdsByListingId</b>.</li>  <li>Add <b>inventoryReference</b> values to an existing campaign by calling either <b>createAdByInventoryReference</b> or <b>bulkCreateAdsByInventoryReference</b>.</li><li>Add an <b>ad group</b> to an existing campaign by calling <b>createAdGroup</b>.</li></ul><p class="tablenote"><b>Note:</b> No matter how you add items to a Promoted Listings campaign, each campaign can contain ads for a maximum of 50,000 items. <br><br>If a rules-based campaign identifies more than 50,000 items, ads are created for only the first 50,000 items identified by the specified criteria, and ads are not created for the remaining items.</p>  <p><b>Creating a campaign</b></p> <p>To create a basic campaign, supply:</p>  <ul><li>The user-defined campaign name</li> <li>The start date (and optionally the end date) of the campaign</li> <li>The eBay marketplace on which the campaign is hosted</li> <li>Details on the campaign funding model</li></ul>  <p>The campaign funding model specifies how the Promoted Listings fee is calculated. Currently, the supported funding models are <code>COST_PER_SALE</code> and <code>COST_PER_CLICK</code>. For complete information on how the fee is calculated and when it applies, see <a href="/api-docs/sell/static/marketing/pl-overview.html#pl-fees">Promoted Listings fees</a>.</p>   <p>If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, campaign "ads" are created by "rule" for the listings that meet the criteria you specify, and these ads are associated with the newly created campaign.</p>  <p>For details on creating Promoted Listings campaigns and how to select the items to be included in your campaigns, see <a href="/api-docs/sell/static/marketing/pl-create-campaign.html">Promoted Listings campaign creation</a>.</p>  <p>For recommendations on which listings are prime for a Promoted Listings ad campaign and to get guidance on how to set the <b>bidPercentage</b> field, see <a href="/api-docs/sell/static/marketing/pl-reco-api.html">Using the Recommendation API to help configure campaigns</a>.</p>  <p class="tablenote"><b>Tip:</b> See <a href="/api-docs/sell/marketing/static/overview.html#PL-requirements">Promoted Listings requirements and restrictions</a> for the details on the marketplaces that support Promoted Listings via the API. See <a href="/api-docs/sell/static/marketing/pl-restrictions">Promoted Listings restrictions</a> for details about campaign limitations and restrictions.</p>',
    successStatus: 201,
  })
  .input(CreateCampaignRequestSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignFindCampaignByAdReference = os
  .route({
    method: 'GET',
    path: '/ad_campaign/find_campaign_by_ad_reference',
    tags: ['campaign'],
    description:
      'This method retrieves the campaigns containing the listing that is specified using either a listing ID, or an inventory reference ID and inventory reference type pair. The request accepts either a <b>listing_id</b>, <i>or</i> an <b>inventory_reference_id</b> and <b>inventory_reference_type</b> pair, as used in the Inventory API.<br /><br />eBay <i>listing IDs</i> are generated by either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a> when you create a listing.<br /><br />An <i>inventory reference ID</i> can be either a seller-defined <b>SKU</b> or <b>inventoryItemGroupKey</b>, as specified in the Inventory API.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      inventory_reference_id: v.optional(v.string()),
      inventory_reference_type: v.optional(v.string()),
      listing_id: v.optional(v.string()),
    }),
  )
  .output(CampaignsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignGetCampaignByName = os
  .route({
    method: 'GET',
    path: '/ad_campaign/get_campaign_by_name',
    tags: ['campaign'],
    description:
      'This method retrieves the details of a single campaign, as specified with the <b>campaign_name</b> query parameter. Note that the campaign name you specify must be an exact, case-sensitive match of the name of the campaign you want to retrieve.</p><p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s campaign names.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ campaign_name: v.string() }))
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignId = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}',
    tags: ['campaign'],
    description:
      'This method retrieves the details of a single campaign, as specified with the <b>campaign_id</b> query parameter.  <p>This method returns all the details of a campaign (including the campaign\'s the selection rules), except the for the listing IDs or inventory reference IDs included in the campaign. These IDs are returned by <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a>.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s campaign IDs.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ campaign_id: v.string() }))
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdCampaignCampaignId = os
  .route({
    method: 'DELETE',
    path: '/ad_campaign/{campaign_id}',
    tags: ['campaign'],
    description:
      'This method deletes the campaign specified by the <code>campaign_id</code> query parameter.<br /><br /><span class="tablenote"><b>Note: </b> You can only delete campaigns that have ended.</span><br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.',
    successStatus: 204,
  })
  .input(v.object({ campaign_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdAd = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/ad',
    tags: ['ad'],
    description:
      'This method retrieves Promoted Listings ads that are associated with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The method retrieves ads related to the specified campaign. Specify the Promoted Listings campaign to target with the <b>campaign_id</b> path parameter.</p>  <p>Because of the large number of possible results, you can use query parameters to paginate the result set by specifying a <b>limit</b>, which dictates how many ads to return on each page of the response. You can also specify how many ads to skip in the result set before returning the first result using the <b>offset</b> path parameter.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the current campaign IDs for the seller.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      ad_group_ids: v.optional(v.string()),
      ad_status: v.optional(v.string()),
      limit: v.optional(v.string()),
      listing_ids: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(AdPagedCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdAd = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/ad',
    tags: ['ad'],
    description:
      'This method adds a listing to an existing Promoted Listings campaign using a <b>listingId</b> value generated by the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>, or using a value generated by an ad group ID. <p>For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, an ad may be directly created for the listing.</p><p>For the listing ID specified in the request, this method:</p>  <ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ad.</li> <li>Associates the ad with the specified campaign.</li></ul>  <p>To create an ad for a listing, specify its <b>listingId</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ad with using the <b>campaign_id</b> path parameter. Listing IDs are generated by eBay when a seller creates listings with the Trading API.</p><p>For Promoted Listings Advanced (PLA) campaigns using the Cost Per Click (CPC) funding model, an ad group must be created first. If no ad group has been created for the campaign, an ad cannot be created.</p><p>For the ad group specified in the request, this method associates the ad with the specified ad group.</p><p>To create an ad for an ad group, specify the name of the ad group in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Ad groups are generated using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> method.</p> <p>You can specify one or more ad groups per campaign.</p><p>Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.</p><p>This call has no response payload. If the ad is successfully created, a <code>201 Created</code> HTTP status code and the <a href="/api-docs/sell/marketing/resources/ad/methods/getAd">getAd</a> URI of the ad are returned in the location header.</p>',
    successStatus: 201,
  })
  .input(
    v.object({
      campaign_id: v.string(),
      adGroupId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. <p><i>Required if</i> the campaign\'s funding model is Cost Per Click (CPC).</p><p>Create an ad group using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> method.</p><p>Specify the campaign to associate the ad group with using the <b>campaign_id</b> path parameter. </p><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
          ),
        ),
      ),
      bidPercentage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br><br><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>,&nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
          ),
        ),
      ),
      listingId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique eBay-assigned ID for a listing that is generated when the listing is created.  <p class="tablenote"><b>Note:</b> This field accepts listing IDs, as generated by the Inventory API, and item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).</p>',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdAdAdId = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/ad/{ad_id}',
    tags: ['ad'],
    description:
      'This method retrieves the specified ad from the specified campaign.  <p>In the request, supply the <b>campaign_id</b> and <b>ad_id</b> as path parameters.</p> <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s current campaign IDs and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to retrieve their current ad IDs.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ ad_id: v.string(), campaign_id: v.string() }))
  .output(AdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdCampaignCampaignIdAdAdId = os
  .route({
    method: 'DELETE',
    path: '/ad_campaign/{campaign_id}/ad/{ad_id}',
    tags: ['ad'],
    description:
      'This method removes the specified ad from the specified campaign.<br /><br />Pass the ID of the ad to delete with the ID of the campaign associated with the ad as path parameters to the call.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get the current list of the seller\'s campaign IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the <b>bulkUpdateAdsStatusByListingId</b> method to change the status of ads to ARCHIVED.',
    successStatus: 204,
  })
  .input(v.object({ ad_id: v.string(), campaign_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdAdAdIdUpdateBid = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/ad/{ad_id}/update_bid',
    tags: ['ad'],
    description:
      'This method updates the bid percentage (also known as the "ad rate") for the specified ad in the specified campaign. <p>In the request, supply the <b>campaign_id</b> and <b>ad_id</b> as path parameters, and supply the new <b>bidPercentage</b> value in the payload of the call.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s current campaign IDs and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get their ad IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      ad_id: v.string(),
      campaign_id: v.string(),
      bidPercentage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdAdGroup = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/ad_group',
    tags: ['ad_group'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves ad groups for the specified campaigns.<br /><br />Each campaign can only have <b>one</b> ad group.<br /><br />In the request, supply the <b>campaign_ids</b> as path parameters.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the current campaign IDs for a seller.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      ad_group_status: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(AdGroupPagedCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdAdGroup = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/ad_group',
    tags: ['ad_group'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds an ad group to an existing PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />To create an ad group for a campaign, specify the <b>defaultBid</b> for the ad group in the payload of the request. Then specify the campaign to which the ad group should be associated using the <b>campaign_id</b> path parameter.<br /><br />Each campaign can have one or more associated ad groups.',
    successStatus: 201,
  })
  .input(
    v.object({
      campaign_id: v.string(),
      defaultBid: v.optional(AmountSchema),
      name: v.optional(
        v.pipe(v.string(), v.description('The seller-defined name of the ad group.')),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdAdGroupAdGroupId = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}',
    tags: ['ad_group'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves the details of a specified ad group, such as the ad group’s default bid and status.<br /><br />In the request, specify the <b>campaign_id</b> and <b>ad_group_id</b> as path parameters.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the current campaign IDs for a seller and call <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> for the ad group ID of the ad group you wish to retrieve.',
    successDescription: 'Success',
  })
  .input(v.object({ ad_group_id: v.string(), campaign_id: v.string() }))
  .output(AdGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdCampaignCampaignIdAdGroupAdGroupId = os
  .route({
    method: 'PUT',
    path: '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}',
    tags: ['ad_group'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the ad group associated with a campaign.<br /><br />With this method, you can modify the <b>default bid</b> for the ad group, change the state of the ad group, or change the name of the ad group. Pass the <b>ad_group_id</b> you want to update as a URI parameter, and configure the <b>adGroupStatus</b> and <b>defaultBid</b> in the request payload.<br /><br />Call <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroup">getAdGroup</a> to retrieve the current default bid and status of the ad group that you would like to update.',
    successStatus: 204,
  })
  .input(
    v.object({
      ad_group_id: v.string(),
      campaign_id: v.string(),
      adGroupStatus: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "An enumeration value representing the current status of the ad group.<p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdGroupStatusEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      defaultBid: v.optional(AmountSchema),
      name: v.optional(
        v.pipe(v.string(), v.description('The updated name for the specified ad group.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestBids = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_bids',
    tags: ['ad_group'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to retrieve the suggested bids for input keywords and match type.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ad_group_id: v.string(),
      campaign_id: v.string(),
      keywords: v.optional(
        v.pipe(
          v.array(KeywordRequestSchema),
          v.description(
            'A list of keywords in the paginated collection. <br /><br /><b>Maximum number of keywords: </b>500',
          ),
        ),
      ),
    }),
  )
  .output(TargetedBidsPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywords = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_keywords',
    tags: ['ad_group'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to retrieve a list of keyword ideas to be targeted for Promoted Listings campaigns.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ad_group_id: v.string(),
      campaign_id: v.string(),
      additionalInfo: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description(
            'A field used to indicate whether additional information and insight data shall be provided for suggested keywords.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code>',
          ),
        ),
      ),
      exclusions: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:ExclusionsEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description(
            'A field used to indicate that the keywords already selected by sellers for the specified listing IDs should be filtered out of the response, and only new and unique keyword recommendations shall be returned.<br /><br /><strong>Valid Value:</strong> <code>ADOPTED_KEYWORDS</code>',
          ),
        ),
      ),
      listingIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of comma-separated listing IDs in the paginated collection. <br /><br /><b>Maximum number of listings requested: </b>300',
          ),
        ),
      ),
      matchType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
          ),
        ),
      ),
    }),
  )
  .output(TargetedKeywordsPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkCreateAdsByInventoryReference = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_create_ads_by_inventory_reference',
    tags: ['ad'],
    description:
      'This method adds multiple listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> to an existing Promoted Listings campaign.<br /><br />For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) model, bulk ads may be directly created for the listing.<br /><br />For each listing specified in the request, this method:<br /><ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ads created.</li> <li>Associates the ads created with the specified campaign.</li></ul><br />To create ads for a listing, specify their <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to which you want to associate the ads using the <b>campaign_id</b> path parameter.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(CreateAdsByInventoryReferenceRequestSchema),
          v.description(
            'A list of inventory reference ID and inventory reference type pairs, and the bid percentage, which the call uses to create ads in bulk.',
          ),
        ),
      ),
    }),
  )
  .output(BulkCreateAdsByInventoryReferenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkCreateAdsByListingId = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_create_ads_by_listing_id',
    tags: ['ad'],
    description:
      'This method adds multiple listings to an existing Promoted Listings campaign using <b>listingId</b> values generated by the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>, or using values generated by an ad group ID.<p>For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, bulk ads may be directly created for the listing.</p><p>For each listing ID specified in the request, this method:</p>  <ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ad.</li> <li>Associates the ad with the specified campaign.</li></ul><p>To create an ad for a listing, specify its <b>listingId</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Listing IDs are generated by eBay when a seller creates listings with the Trading API.</p><p>You can specify a maximum of <b>500 listings per call</b> and each campaign can have ads for a maximum of 50,000 items. Be aware when using this call that each variation in a multiple-variation listing creates an individual ad.</p><p>For Promoted Listings Advanced (PLA) campaigns using the Cost Per Click (CPC) funding model, an ad group must be created first. If no ad group has been created for the campaign, ads cannot be created.</p><p>For the ad group specified in the request, this method associates the ad with the specified ad group.</p><p>To create an ad for an ad group, specify the name of the ad group plus the <b>defaultBid</b> for the ad in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Ad groups are generated using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a>  method.</p> <p>You can specify one or more ad groups per campaign.</p><p>Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(CreateAdRequestSchema),
          v.description(
            'An array of listing IDs and their associated bid percentages, which the request uses to create ads in bulk. This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).  <br><br><b>Maximum: </b> 500 IDs per call',
          ),
        ),
      ),
    }),
  )
  .output(BulkAdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkCreateKeyword = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_create_keyword',
    tags: ['keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds keywords, in bulk, to an existing PLA ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br /><br />This method also sets the CPC rate for each keyword.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(CreateKeywordRequestSchema),
          v.description(
            'This array is used to pass in multiple keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model. Up to {max value} keywords can be created with one call.',
          ),
        ),
      ),
    }),
  )
  .output(BulkCreateKeywordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkDeleteAdsByInventoryReference = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_delete_ads_by_inventory_reference',
    tags: ['ad'],
    description:
      'This method works with listings created with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.<br /><br />The method deletes a set of ads, as specified by a list of inventory reference IDs, from the specified campaign. <i>Inventory reference IDs</i> are seller-defined IDs that are used with the Inventory API</a>.<br /><br />Pass the <b>campaign_id</b> as a path parameter and populate the payload with a list of <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b> pairs that you want to delete.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(DeleteAdsByInventoryReferenceRequestSchema),
          v.description(
            'A list of inventory referenceID and inventory reference type pairs that specify the set of ads to remove in bulk.',
          ),
        ),
      ),
    }),
  )
  .output(BulkDeleteAdsByInventoryReferenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkDeleteAdsByListingId = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_delete_ads_by_listing_id',
    tags: ['ad'],
    description:
      'This method works with listing IDs created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.<br /><br />The method deletes a set of ads, as specified by a list of <b>listingID</b> values from a Promoted Listings campaign. A listing ID value is generated by eBay when a seller creates a listing with either the Trading API and Inventory API.<br /><br />Pass the <b>campaign_id</b> as a path parameter and populate the payload with the set of listing IDs that you want to delete.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the <a href="/api-docs/sell/marketing/resources/ad/methods/bulkUpdateAdsStatusByListingId">bulkUpdateAdsStatusByListingId</a> method to change the status of ads to ARCHIVED.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(DeleteAdRequestSchema),
          v.description('An array of the listing IDs that identify the ads to remove.'),
        ),
      ),
    }),
  )
  .output(BulkDeleteAdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReference = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_inventory_reference',
    tags: ['ad'],
    description:
      'This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method updates the <b>bidPercentage</b> values for a set of ads associated with the specified campaign.</p>  <p>Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their associated updated <b>bidPercentage</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.</p>  <p>Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(CreateAdsByInventoryReferenceRequestSchema),
          v.description(
            'A list of inventory reference ID and inventory reference type pairs, and the bid percentage, which the call uses to create ads in bulk.',
          ),
        ),
      ),
    }),
  )
  .output(BulkUpdateAdsByInventoryReferenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkUpdateAdsBidByListingId = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_listing_id',
    tags: ['ad'],
    description:
      'This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method updates the <b>bidPercentage</b> values for a set of ads associated with the specified campaign.</p>  <p>Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their associated updated <b>bidPercentage</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.</p>  <p>Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(CreateAdRequestSchema),
          v.description(
            'An array of listing IDs and their associated bid percentages, which the request uses to create ads in bulk. This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).  <br><br><b>Maximum: </b> 500 IDs per call',
          ),
        ),
      ),
    }),
  )
  .output(BulkAdUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkUpdateAdsStatus = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_update_ads_status',
    tags: ['ad'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method works with listings created with either the <a href= "/Devzone/XML/docs/Reference/eBay/index.html">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />This method updates the status of ads in bulk.<br /><br />Specify the <b>campaign_id</b> you want to update as a URI parameter, and configure the <b>adGroupStatus</b> in the request payload.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(UpdateAdStatusRequestSchema),
          v.description('An array of listing IDs and bid percentages.'),
        ),
      ),
    }),
  )
  .output(BulkAdUpdateStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkUpdateAdsStatusByListingId = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_update_ads_status_by_listing_id',
    tags: ['ad'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The method updates the status of ads in bulk, based on listing ID values.<br /><br />Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their updated <b>adStatus</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to retrieve a list of seller inventory reference IDs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(UpdateAdStatusByListingIdRequestSchema),
          v.description('An array of listing IDs and bid percentages.'),
        ),
      ),
    }),
  )
  .output(BulkAdUpdateStatusByListingIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdBulkUpdateKeyword = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/bulk_update_keyword',
    tags: ['keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the bids and statuses of keywords, in bulk, for an existing PLA campaign.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      requests: v.optional(
        v.pipe(
          v.array(UpdateKeywordByKeywordIdRequestSchema),
          v.description(
            'Use this array to update the bid values and/or statuses of one or more existing keywords.',
          ),
        ),
      ),
    }),
  )
  .output(BulkUpdateKeywordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdClone = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/clone',
    tags: ['campaign'],
    description:
      'This method clones (makes a copy of) the specified campaign\'s <b>campaign criterion</b>. The <b>campaign criterion</b> is a container for the fields that define the criteria for a rule-based campaign.<p>To clone a campaign, supply the <b>campaign_id</b> as a path parameter in your call. There is no request payload.</p>  <p>The ID of the newly-cloned campaign is returned in the <b>Location</b> response header.</p><p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s current campaign IDs.</p>  <p><b>Requirement: </b>In order to clone a campaign, the <b>campaignStatus</b> must be <code>ENDED</code> and the campaign must define a set of selection rules (it must be a rules-based campaign).</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      campaignName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A seller-defined name for the newly-cloned campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
          ),
        ),
      ),
      fundingStrategy: v.optional(FundingStrategySchema),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date and time the cloned campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <b>getCampaign</b> to check the status of the campaign.</p>',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdCreateAdsByInventoryReference = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/create_ads_by_inventory_reference',
    tags: ['ad'],
    description:
      'This method adds a listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> to an existing Promoted Listings campaign.<br /><br />For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, an ad may be directly created for the listing.<br /><br />For each listing specified in the request, this method:<br /><ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ads created.</li> <li>Associates the created ad with the specified campaign.</li></ul><br />To create an ad for a listing, specify its <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ad with using the <b>campaign_id</b> path parameter.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.',
    successStatus: 201,
  })
  .input(
    v.object({
      campaign_id: v.string(),
      adGroupId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<span class="tablenote"><b>Note:</b> This field is not currently in use. Ad groups are only applicable to Promoted Listings Advanced (PLA) ad campaigns that use the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
          ),
        ),
      ),
      bidPercentage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br /><br /><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).<br /><br />The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee.<br /><br />The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign.<br /><br />The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>,&nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
          ),
        ),
      ),
      inventoryReferenceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>  <p>An <i>inventoryItemGroupKey</i> is a value that the seller defines to indicate a listing that\'s the parent of an inventory item group (a multiple-variation listing, such as a listing for a shirt that\'s available in multiple sizes and colors).</p>  <p>You must always specify both an <b>inventoryReferenceId</b> and an <b>inventoryReferenceType</b> to indicate an item that\'s managed with the Inventory API.</p>',
          ),
        ),
      ),
      inventoryReferenceType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>. <p>You must always pair an <b>inventoryReferenceId</b> with and <b>inventoryReferenceType</b>.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
          ),
        ),
      ),
    }),
  )
  .output(AdReferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdDeleteAdsByInventoryReference = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/delete_ads_by_inventory_reference',
    tags: ['ad'],
    description:
      'This method works with listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method deletes ads using a list of seller-defined inventory reference IDs, used with the Inventory API, that are associated with the specified campaign ID.</p> <p>Specify the campaign ID (as a path parameter) and a list of <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b> pairs to be deleted.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of the seller\'s current campaign IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the bulkUpdateAdsStatusByInventoryReference method to change the status of ads to ARCHIVED.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      inventoryReferenceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing.',
          ),
        ),
      ),
      inventoryReferenceType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The enumeration value passed into this field indicates the type of value used for the corresponding <b>inventoryReferenceId</b> value. The enumeration value used here will either be <code>INVENTORY_ITEM</code> (to delete the ad for a single SKU listing) or <code>INVENTORY_ITEM_GROUP</code> (to delete the ad for a multiple-variation listing). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
          ),
        ),
      ),
    }),
  )
  .output(AdIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdEnd = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/end',
    tags: ['campaign'],
    description:
      'This method ends an active (<code>RUNNING</code>) or paused campaign. Specify the campaign you want to end by supplying its campaign ID in a query parameter.  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
    successStatus: 204,
  })
  .input(v.object({ campaign_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdGetAdsByInventoryReference = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/get_ads_by_inventory_reference',
    tags: ['ad'],
    description:
      'This method retrieves Promoted Listings ads associated with listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> from the specified campaign.<br /><br />Supply the <b>campaign_id</b> as a path parameter and use query parameters to specify the <b>inventory_reference_id</b> and <b>inventory_reference_type</b> pairs.<br /><br />In the Inventory API, an <i>inventory reference ID</i> is either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b> (a seller-defined ID for an inventory item group, which is an entity that\'s used in the Inventory API to create a multiple-variation listing). To indicate a listing managed by the Inventory API, you must always specify both an <b>inventory_reference_id</b> and the associated <b>inventory_reference_type</b>.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve all of the seller\'s the current campaign IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      inventory_reference_id: v.string(),
      inventory_reference_type: v.string(),
    }),
  )
  .output(AdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdKeyword = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/keyword',
    tags: ['keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method can be used to retrieve all of the keywords for ad groups in PLA campaigns that use the Cost Per Click (CPC) funding model.<br /><br />In the request, specify the <b>campaign_id</b> as a path parameter. If one or more <b>ad_group_ids</b> are passed in the request body, the keywords for those ad groups will be returned. If <b>ad_group_ids</b> are not passed in the response body, the call will return all the keywords in the campaign.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      ad_group_ids: v.optional(v.string()),
      keyword_status: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(KeywordPagedCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdKeyword = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/keyword',
    tags: ['keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method creates keywords using a specified campaign ID for an existing PLA campaign.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/suggestKeywords">suggestKeywords</a> method to retrieve a list of keyword ideas to be targeted for PLA campaigns, and call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
    successStatus: 201,
  })
  .input(
    v.object({
      campaign_id: v.string(),
      adGroupId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group that the corresponding keyword will be added to. This ad group must be a part of the campaign that is specified in the call URI.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller, and <a href="/api-docs/sell/marketing/resources/keywords/methods/getKeywords">getKeywords</a> to retrieve the keyword IDs for a seller\'s keywords.</span>',
          ),
        ),
      ),
      bid: v.optional(AmountSchema),
      keywordText: v.optional(
        v.pipe(v.string(), v.description('Input the keyword into this field.')),
      ),
      matchType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdKeywordKeywordId = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/keyword/{keyword_id}',
    tags: ['keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves details on a specific keyword from an ad group within a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />In the request, specify the <b>campaign_id</b> and <b>keyword_id</b> as path parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller and call the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords">getKeywords</a> method to retrieve their keyword IDs.',
    successDescription: 'Success',
  })
  .input(v.object({ campaign_id: v.string(), keyword_id: v.string() }))
  .output(KeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdCampaignCampaignIdKeywordKeywordId = os
  .route({
    method: 'PUT',
    path: '/ad_campaign/{campaign_id}/keyword/{keyword_id}',
    tags: ['keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates keywords using a campaign ID and keyword ID for an existing PLA campaign.<br /><br />In the request, specify the <b>campaign_id</b> and <b>keyword_id</b> as path parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller and call the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords">getKeywords</a> method to retrieve their keyword IDs.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      keyword_id: v.string(),
      bid: v.optional(AmountSchema),
      keywordStatus: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a href=\"/api-docs/sell/marketing/resources/keyword/methods/getKeyword\">getKeyword</a> method.</p><p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdPause = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/pause',
    tags: ['campaign'],
    description:
      'This method pauses an active (RUNNING) campaign.  <p>You can restart the campaign by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/resumeCampaign">resumeCampaign</a>, as long as the campaign\'s end date is in the future.</p>  <p><b>Note: </b> The listings associated with a paused campaign cannot be added into another campaign.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
    successStatus: 204,
  })
  .input(v.object({ campaign_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdResume = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/resume',
    tags: ['campaign'],
    description:
      'This method resumes a paused campaign, as long as its end date is in the future. Supply the <b>campaign_id</b> for the campaign you want to restart as a query parameter in the request.  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ campaign_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdCampaignCampaignIdSuggestItems = os
  .route({
    method: 'GET',
    path: '/ad_campaign/{campaign_id}/suggest_items',
    tags: ['campaign'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to obtain ideas for listings, which can be targeted for Promoted Listings campaigns.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      category_ids: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(TargetedAdsPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdUpdateAdRateStrategy = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/update_ad_rate_strategy',
    tags: ['campaign'],
    description:
      'This method updates the ad rate strategy for an existing Promoted Listings Standard (PLS) rules-based ad campaign that uses the Cost Per Sale (CPS) funding model.<br /><br />Specify the <b>campaign_id</b> as a path parameter. You can retrieve the campaign IDs for a seller by calling the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the CPS funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      adRateStrategy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The ad rate strategy that shall be applied to the campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdRateStrategyEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      bidPercentage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is the default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
          ),
        ),
      ),
      dynamicAdRatePreferences: v.optional(
        v.pipe(
          v.array(DynamicAdRatePreferenceSchema),
          v.description(
            'A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Dynamic adjustment is only applicable when the <b>adRateStrategy</b> is set to <code>DYNAMIC</code>.</span><br /><b>Default:</b> <code>FIXED</code>',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdUpdateCampaignBudget = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/update_campaign_budget',
    tags: ['campaign'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the daily budget for a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />A click occurs when an eBay user finds and clicks on the seller’s listing (within the search results) after using a keyword that the seller has created for the campaign. For each ad in an ad group in the campaign, each click triggers a cost, which gets subtracted from the campaign’s daily budget. If the cost of the clicks exceeds the daily budget, the Promoted Listings campaign will be paused until the next day.<br /><br />Specify the <b>campaign_id</b> as a path parameter. You can retrieve the campaign IDs for a seller by calling the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ campaign_id: v.string(), daily: v.optional(BudgetRequestSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdCampaignCampaignIdUpdateCampaignIdentification = os
  .route({
    method: 'POST',
    path: '/ad_campaign/{campaign_id}/update_campaign_identification',
    tags: ['campaign'],
    description:
      'This method can be used to change the name of a campaign, as well as modify the start or end dates. <p>Specify the <b>campaign_id</b> you want to update as a URI parameter, and configure the <b>campaignName</b> and <b>startDate</b> in the request payload.  <p>If you want to change only the end date of the campaign, specify the current campaign name, set <b>endDate</b> as desired, and set <b>startDate</b> to the actual start date of the campaign. This applies if the campaign status is <code>RUNNING</code> or <code>PAUSED</code>. You can retrieve the <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p> <p>Note that if you do not set a new end date in this call, any current <b>endDate</b> value will be set to <code>null</code>. To preserve the currently-set end date, you must specify the value again in your request.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s campaign details, including the campaign ID, campaign name, and the start and end dates of the campaign.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      campaign_id: v.string(),
      campaignName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The new seller-defined name for the campaign. This value must be unique for the seller. <p>If you don't want to change the name of the campaign, specify the current campaign name in this field.<p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters.",
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.<p>If you want to change only the end date of the campaign, you must specify the current campaign name, set the <b>endDate</b> as desired, and set the <b>startDate</b> to the actual start date of the campaign. This applies if the campaign status is <code>RUNNING</code> or <code>PAUSED</code>. You can retrieve the <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p> <p>Note that if you do not set a new end date in this call, any current endDate value will be set to null. To preserve the currently-set end date, you must specify the value again in your request.</p>',
          ),
        ),
      ),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The new start date for the campaign, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>).<p>If the campaign status is <code>RUNNING</code> or <code>PAUSED</code>, the <b>startDate</b> must be specified and must be the actual start date of the campaign, even if you are only changing the <b>endDate</b>. You can retrieve the campaign\'s <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p><p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
