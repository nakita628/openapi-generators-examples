import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const adCampaignRouter = t.router({
  getAdCampaign: t.procedure
    .input(
      v.partial(
        v.object({
          campaign_name: v.string(),
          campaign_status: v.string(),
          end_date_range: v.string(),
          funding_strategy: v.string(),
          limit: v.string(),
          offset: v.string(),
          start_date_range: v.string(),
        }),
      ),
    )
    .output(CampaignPagedCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaign: t.procedure
    .input(
      v.pipe(
        CreateCampaignRequestSchema,
        v.description('This type defines the fields for the create campaign request.'),
      ),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignFindCampaignByAdReference: t.procedure
    .input(
      v.partial(
        v.object({
          inventory_reference_id: v.string(),
          inventory_reference_type: v.string(),
          listing_id: v.string(),
        }),
      ),
    )
    .output(CampaignsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignGetCampaignByName: t.procedure
    .input(v.object({ campaign_name: v.string() }))
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignId: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdCampaignCampaignId: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdAd: t.procedure
    .input(
      v.object({
        ad_group_ids: v.optional(v.string()),
        ad_status: v.optional(v.string()),
        campaign_id: v.string(),
        limit: v.optional(v.string()),
        listing_ids: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(AdPagedCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdAd: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdAdAdId: t.procedure
    .input(v.object({ ad_id: v.string(), campaign_id: v.string() }))
    .output(AdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdCampaignCampaignIdAdAdId: t.procedure
    .input(v.object({ ad_id: v.string(), campaign_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdAdAdIdUpdateBid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdAdGroup: t.procedure
    .input(
      v.object({
        ad_group_status: v.optional(v.string()),
        campaign_id: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(AdGroupPagedCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdAdGroup: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        defaultBid: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The seller-defined name of the ad group.')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdAdGroupAdGroupId: t.procedure
    .input(v.object({ ad_group_id: v.string(), campaign_id: v.string() }))
    .output(AdGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdCampaignCampaignIdAdGroupAdGroupId: t.procedure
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
        defaultBid: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The updated name for the specified ad group.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdAdGroupAdGroupIdSuggestBids: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywords: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkCreateAdsByInventoryReference: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkCreateAdsByListingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkCreateKeyword: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkDeleteAdsByInventoryReference: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkDeleteAdsByListingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReference: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkUpdateAdsBidByListingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkUpdateAdsStatus: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkUpdateAdsStatusByListingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdBulkUpdateKeyword: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdClone: t.procedure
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
        fundingStrategy: v.optional(
          v.pipe(
            FundingStrategySchema,
            v.description(
              'This container is used to set the funding model and default bid percentage for the campaign to be cloned.',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdCreateAdsByInventoryReference: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdDeleteAdsByInventoryReference: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdEnd: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdGetAdsByInventoryReference: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        inventory_reference_id: v.string(),
        inventory_reference_type: v.string(),
      }),
    )
    .output(AdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdKeyword: t.procedure
    .input(
      v.object({
        ad_group_ids: v.optional(v.string()),
        campaign_id: v.string(),
        keyword_status: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(KeywordPagedCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdKeyword: t.procedure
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
        bid: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'This container is used to set the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/suggestBids">suggestBids</a> method to retrieve the suggested bids for keywords.</span>',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdKeywordKeywordId: t.procedure
    .input(v.object({ campaign_id: v.string(), keyword_id: v.string() }))
    .output(KeywordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdCampaignCampaignIdKeywordKeywordId: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        keyword_id: v.string(),
        bid: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'This container is used to set or change the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdPause: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdResume: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdCampaignCampaignIdSuggestItems: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        category_ids: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(TargetedAdsPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdUpdateAdRateStrategy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdUpdateCampaignBudget: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        daily: v.optional(
          v.pipe(
            BudgetRequestSchema,
            v.description(
              'The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign. This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the campaign will be turned off until the next day.<br /><br /><b>Valid Values</b>:<ul><li><code>50.00</code></li><li><code>100.00</code></li></ul>',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdCampaignCampaignIdUpdateCampaignIdentification: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
