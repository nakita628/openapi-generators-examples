import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CategoryTypeSchema,
  FulfillmentPolicyRequestSchema,
  FulfillmentPolicyResponseSchema,
  FulfillmentPolicySchema,
  RegionSetSchema,
  SetFulfillmentPolicyResponseSchema,
  ShippingOptionSchema,
  TimeDurationSchema,
} from '../components'

export const getFulfillmentPolicy = os
  .route({
    method: 'GET',
    path: '/fulfillment_policy',
    tags: ['fulfillment_policy'],
    description:
      'This method retrieves all the fulfillment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ marketplace_id: v.string() }))
  .output(FulfillmentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFulfillmentPolicy = os
  .route({
    method: 'POST',
    path: '/fulfillment_policy/',
    tags: ['fulfillment_policy'],
    description:
      'This method creates a new fulfillment policy where the policy encapsulates seller\'s terms for fulfilling item purchases. Fulfillment policies include the shipment options that the seller offers to buyers.  <br/><br/>Each policy targets a specific eBay marketplace and a category group type, and you can create multiple policies for each combination. <br/><br/>A successful request returns the <b>getFulfillmentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>  <p><b>Using the eBay standard envelope service (eSE)</b></p>  <p>The eBay standard envelope service (eSE) is a domestic envelope service with tracking through eBay. This service applies to specific Trading Cards categories (not all categories are supported), and to Coins & Paper Money, Postcards, and Stamps. See <a href="/api-docs/sell/static/seller-accounts/using-the-ebay-standard-envelope-service.html" target="_blank">Using the eBay standard envelope (eSE) service</a>.</p>',
    successStatus: 201,
  })
  .input(FulfillmentPolicyRequestSchema)
  .output(SetFulfillmentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFulfillmentPolicyGetByPolicyName = os
  .route({
    method: 'GET',
    path: '/fulfillment_policy/get_by_policy_name',
    tags: ['fulfillment_policy'],
    description:
      'This method retrieves the details for a specific fulfillment policy. In the request, supply both the policy <code>name</code> and its associated <code>marketplace_id</code> as query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ marketplace_id: v.string(), name: v.string() }))
  .output(FulfillmentPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFulfillmentPolicyFulfillmentPolicyId = os
  .route({
    method: 'GET',
    path: '/fulfillment_policy/{fulfillmentPolicyId}',
    tags: ['fulfillment_policy'],
    description:
      'This method retrieves the complete details of a fulfillment policy. Supply the ID of the policy you want to retrieve using the <b>fulfillmentPolicyId</b> path parameter.',
    successDescription: 'Success',
  })
  .input(v.object({ fulfillmentPolicyId: v.string() }))
  .output(FulfillmentPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFulfillmentPolicyFulfillmentPolicyId = os
  .route({
    method: 'PUT',
    path: '/fulfillment_policy/{fulfillmentPolicyId}',
    tags: ['fulfillment_policy'],
    description:
      'This method updates an existing fulfillment policy. Specify the policy you want to update using the <b>fulfillment_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.',
  })
  .input(
    v.object({
      fulfillmentPolicyId: v.string(),
      categoryTypes: v.optional(
        v.pipe(
          v.array(CategoryTypeSchema),
          v.description(
            'This container is used to specify whether the fulfillment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A seller-defined description of the fulfillment policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
          ),
        ),
      ),
      freightShipping: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This field is included and set to <code>true</code> if freight shipping is available for the item. Freight shipping can be used for large items over 150 lbs.<br/><br/><b>Default</b>: false',
          ),
        ),
      ),
      globalShipping: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This field is included and set to <code>true</code> if the seller wants to use the Global Shipping Program for international shipments. See the <a href="https://pages.ebay.com/help/sell/shipping-globally.html ">Global Shipping Program</a> help topic for more details and requirements on the Global Shipping Program.<br/><br/>It is possible for a seller to use a combination of the Global Shipping Program and other international shipping services. <br/><br/>If this value is set to <code>false</code> or if the field is omitted, the seller is responsible for manually specifying individual international shipping services (if the seller ships internationally)., as described in <a href="https://developer.ebay.com/api-docs/sell/static/seller-accounts/ht_shipping-worldwide.html ">Setting up worldwide shipping</a>. <br/><br/>Sellers can opt in or out of the Global Shipping Program through the Shipping preferences in My eBay.<br /><br /><span class="tablenote"><b>Note</b>: On the US marketplace, the <em><b>Global Shipping Program</b></em> is scheduled to be replaced by a new intermediated international shipping program called <em><b>eBay International Shipping</b></em>. US sellers who are opted in to the Global Shipping Program will be automatically opted in to eBay International Shipping when it becomes available to them. All US sellers will be migrated by March 31, 2023. <br /><br />eBay International Shipping is an account level setting, and no field needs to be set in a Fulfillment business policy to enable it. As long as the US seller\'s account is opted in to eBay International Shipping, this shipping option will be enabled automatically for all listings where international shipping is available. <br /><br />A US seller who is opted in to eBay International Shipping can also specify individual international shipping service options for a Fulfillment business policy.</span><p><b>Default</b>: false</p>',
          ),
        ),
      ),
      handlingTime: v.optional(TimeDurationSchema),
      localPickup: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This field should be included and set to <code>true</code> if local pickup is one of the fulfillment options available to the buyer. It is possible for the seller to make local pickup and some shipping service options available to the buyer.<br/><br/>With local pickup, the buyer and seller make arrangements for pickup time and location.<br/><br/><b>Default</b>: <code>false</code>',
          ),
        ),
      ),
      marketplaceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The ID of the eBay marketplace to which this fulfillment policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A seller-defined name for this fulfillment policy. Names must be unique for policies assigned to the same marketplace. <br/><br/><b>Max length</b>: 64',
          ),
        ),
      ),
      pickupDropOff: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This field should be included and set to <code>true</code> if the seller offers the "Click and Collect" feature for an item. <p>To enable "Click and Collect" on a listing, a seller must be eligible for Click and Collect. Currently, Click and Collect is available to only large retail merchants selling in the eBay AU and UK marketplaces.</p>  <p>In addition to setting this field to <code>true</code>, the merchant must also do the following to enable the "Click and Collect" option on a listing: <ul><li>Have inventory for the product at one or more physical stores tied to the merchant\'s account. <p>Sellers can use the <b>createInventoryLocaion</b> method in the Inventory API to associate physical stores to their account and they can then can add inventory to specific store locations.</p></li><li>Set an immediate payment requirement on the item. The immediate payment feature requires the seller to: <ul><li>Set the <b>immediatePay</b> flag in the payment policy to \'true\'.</li><li>Have a valid store location with a complete street address.</li></ul></li></ul><p>When a merchant successfully lists an item with Click and Collect, prospective buyers within a reasonable distance from one of the merchant\'s stores (that has stock available) will see the "Available for Click and Collect" option on the listing, along with information on the closest store that has the item.</p><b>Default</b>: false',
          ),
        ),
      ),
      shipToLocations: v.optional(RegionSetSchema),
      shippingOptions: v.optional(
        v.pipe(
          v.array(ShippingOptionSchema),
          v.description(
            'This array is used to provide detailed information on the domestic and international shipping options available for the policy. <br /><br />A separate <b>ShippingOption</b> object is required for domestic shipping service options and for international shipping service options (if the seller ships to international locations). <ul><li>The <b>optionType</b> field is used to indicate whether the <b>ShippingOption</b> object applies to domestic or international shipping, and the <b>costType</b> field is used to indicate whether flat-rate shipping or calculated shipping will be used.</li> <li>The <b>rateTableId</b> field can be used to associate a defined shipping rate table to the policy, and the <b>packageHandlingCost</b> container can be used to set a handling charge for the policy.</li></ul> <p>A separate <b>ShippingServices</b> object will be used to specify cost and other details for every available domestic and international shipping service option. </p>',
          ),
        ),
      ),
    }),
  )
  .output(SetFulfillmentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFulfillmentPolicyFulfillmentPolicyId = os
  .route({
    method: 'DELETE',
    path: '/fulfillment_policy/{fulfillmentPolicyId}',
    tags: ['fulfillment_policy'],
    description:
      'This method deletes a fulfillment policy. Supply the ID of the policy you want to delete in the <b>fulfillmentPolicyId</b> path parameter.',
    successStatus: 204,
  })
  .input(v.object({ fulfillmentPolicyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
