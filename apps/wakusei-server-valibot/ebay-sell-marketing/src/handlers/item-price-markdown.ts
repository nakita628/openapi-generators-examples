import { os } from '@orpc/server'
import * as v from 'valibot'
import { ItemPriceMarkdownSchema, SelectedInventoryDiscountSchema } from '../components'

export const postItemPriceMarkdown = os
  .route({
    method: 'POST',
    path: '/item_price_markdown',
    tags: ['item_price_markdown'],
    description:
      'This method creates an <b>item price markdown promotion</b> (know simply as a "markdown promotion") where a discount amount is applied directly to the items included the promotion. Discounts can be specified as either a monetary amount or a percentage off the standard sales price. eBay highlights promoted items by placing teasers for the items throughout the online sales flows.  <p>Unlike an <a href="/api-docs/sell/marketing/resources/item_promotion/methods/createItemPromotion">item promotion</a>, a markdown promotion does not require the buyer meet a "threshold" before the offer takes effect. With markdown promotions, all the buyer needs to do is purchase the item to receive the promotion benefit.</p>  <p class="tablenote"><b>Important:</b> There are some restrictions for which listings are available for price markdown promotions. For details, see <a href="/api-docs/sell/marketing/static/overview.html#PM-requirements">Promotions Manager requirements and restrictions</a>. <br><br>In addition, we recommend you list items at competitive prices before including them in your markdown promotions. For an extensive list of pricing recommendations, see the <b>Growth</b> tab in Seller Hub.</p> <p>There are two ways to add items to markdown promotions:</p> <ul><li><b>Key-based promotions</b> select items using either the listing IDs or inventory reference IDs of the items you want to promote. Note that if you use inventory reference IDs, you must specify both the <b>inventoryReferenceId</b> and the associated <b>inventoryReferenceType</b> of the item(s) you want to include the promotion.</li>  <li><b>Rule-based promotions</b> select items using a list of eBay category IDs or seller Store category IDs. Rules can further constrain items in a promotion by minimum and maximum prices, brands, and item conditions.</li></ul>  <p>New promotions must be created in either a <code>DRAFT</code> or a <code>SCHEDULED</code> state. Use the DRAFT state when you are initially creating a promotion and you want to be sure it\'s correctly configured before scheduling it to run. When you create a promotion, the promotion ID is returned in the <b>Location</b> response header. Use this ID to reference the promotion in subsequent requests (such as to schedule a promotion that\'s in a DRAFT state).</p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/promotions-manager.html">Promotions Manager</a> in the <i>Selling Integration Guide</i> for details and examples showing how to create and manage seller promotions.</p>  <p>Markdown promotions are available on all eBay marketplaces. For more information, see <a href="/api-docs/sell/marketing/static/overview.html#PM-requirements">Promotions Manager requirements and restrictions</a>.</p>',
    successStatus: 201,
  })
  .input(ItemPriceMarkdownSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemPriceMarkdownPromotionId = os
  .route({
    method: 'GET',
    path: '/item_price_markdown/{promotion_id}',
    tags: ['item_price_markdown'],
    description:
      'This method returns the complete details of the item price markdown promotion that\'s indicated by the <b>promotion_id</b> path parameter. <br><br>Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.',
    successDescription: 'Success',
  })
  .input(v.object({ promotion_id: v.string() }))
  .output(ItemPriceMarkdownSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItemPriceMarkdownPromotionId = os
  .route({
    method: 'PUT',
    path: '/item_price_markdown/{promotion_id}',
    tags: ['item_price_markdown'],
    description:
      "This method updates the specified item price markdown promotion with the new configuration that you supply in the payload of the request. Specify the promotion you want to update using the <b>promotion_id</b> path parameter. Call <a href=\"/api-docs/sell/marketing/resources/promotion/methods/getPromotions\">getPromotions</a> to retrieve the IDs of a seller's promotions.  <br><br>When updating a promotion, supply all the fields that you used to configure the original promotion (and not just the fields you are updating). eBay replaces the specified promotion with the values you supply in the update request and if you don't pass a field that currently has a value, the update request fails.  <br><br>The parameters you are allowed to update with this request depend on the status of the promotion you're updating:  <ul><li>DRAFT or SCHEDULED promotions: You can update any of the parameters in these promotions that have not yet started to run, including the <b>discountRules</b>.</li> <li>RUNNING promotions: You can change the <b>endDate</b> and the item's inventory but you cannot change the promotional discount or the promotion's start date.</li> <li>ENDED promotions: Nothing can be changed.</li></ul>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      promotion_id: v.string(),
      applyFreeShipping: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to <code>true</code>, free shipping is applied to the first shipping service specified for the item. The first domestic shipping option is set to "free shipping," regardless if the shipping <b>optionType</b> for that service is set to <code>FLAT_RATE</code>, <code>CALCULATED</code>, or <code>NOT_SPECIFIED</code> (freight). This flag essentially adds free shipping as a promotional bonus. <br><br><b>Default:</b> <code>false</code>',
          ),
        ),
      ),
      autoSelectFutureInventory: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to <code>true</code>, eBay will automatically add inventory items to the markdown promotion if they meet the <b>selectedInventoryDiscounts</b> criteria specified for the markdown promotion.  <br><br><b>Default:</b> <code>false</code>',
          ),
        ),
      ),
      blockPriceIncreaseInItemRevision: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If set to <code>true</code>, price increases (including removing the free shipping flag) are blocked and an error message is returned if a seller attempts to adjust the price of an item that's partaking in this markdown promotion. If set to <code>false</code>, an item is dropped from the markdown promotion if the seller adjusts the price.  <br><br><b>Default:</b> <code>false</code>",
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This field is required if you are configuring an MARKDOWN_SALE promotion. <br><br>This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." A tag line appears under the "offer-type text" that is generated for the promotion. The text is displayed on the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the event page for the promotion.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "20% off".</p>  <br><b>Maximum length:</b> 50',
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date and time the promotion ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). The value supplied for <b>endDate</b> must be at least 24 hours after the value supplied for the <b>startDate</b> of the markdown promotion.<br><br>For display purposes, convert this time into the local time of the seller.  <br><br><b>Max value:</b><ul><li><code>14</code> days for the AT, CH, DE, ES, FR, IE, IT, and UK, marketplaces.</li>  <li><code>45</code> days for all other marketplaces.</li></ul>',
          ),
        ),
      ),
      marketplaceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The eBay marketplace ID of the site where the markdown promotion is hosted. Markdown promotions are supported on all eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The seller-defined name or 'title' of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90",
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "This field is ignored in markdown promotions. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      promotionImageUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, populate this field with a URL that points to an image to be used with the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
          ),
        ),
      ),
      promotionStatus: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The current status of the promotion. When creating a new promotion, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>.  <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> promotion. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      selectedInventoryDiscounts: v.optional(
        v.pipe(
          v.array(SelectedInventoryDiscountSchema),
          v.description(
            'A list that defines the sets of selected items for the markdown promotion and the discount specified for promotion.',
          ),
        ),
      ),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemPriceMarkdownPromotionId = os
  .route({
    method: 'DELETE',
    path: '/item_price_markdown/{promotion_id}',
    tags: ['item_price_markdown'],
    description:
      'This method deletes the item price markdown promotion specified by the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.  <br><br>You can delete any promotion with the exception of those that are currently active (RUNNING). To end a running promotion, call <a href="/api-docs/sell/marketing/resources/item_price_markdown/methods/updateItemPriceMarkdownPromotion">updateItemPriceMarkdownPromotion</a> and adjust the <b>endDate</b> field as appropriate.',
    successStatus: 204,
  })
  .input(v.object({ promotion_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
