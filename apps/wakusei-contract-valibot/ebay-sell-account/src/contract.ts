import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CategoryTypeSchema,
  CustomPolicyCreateRequestSchema,
  CustomPolicyResponseSchema,
  CustomPolicySchema,
  DepositSchema,
  FulfillmentPolicyRequestSchema,
  FulfillmentPolicyResponseSchema,
  FulfillmentPolicySchema,
  InternationalReturnOverrideTypeSchema,
  KycResponseSchema,
  PaymentMethodSchema,
  PaymentPolicyRequestSchema,
  PaymentPolicyResponseSchema,
  PaymentPolicySchema,
  PaymentsProgramOnboardingResponseSchema,
  PaymentsProgramResponseSchema,
  ProgramSchema,
  ProgramsSchema,
  RateTableResponseSchema,
  RegionSetSchema,
  ReturnPolicyRequestSchema,
  ReturnPolicyResponseSchema,
  ReturnPolicySchema,
  SalesTaxSchema,
  SalesTaxesSchema,
  SellerEligibilityMultiProgramResponseSchema,
  SellingPrivilegesSchema,
  SetFulfillmentPolicyResponseSchema,
  SetPaymentPolicyResponseSchema,
  SetReturnPolicyResponseSchema,
  ShippingOptionSchema,
  SubscriptionResponseSchema,
  TimeDurationSchema,
} from './components'

export const contract = {
  getAdvertisingEligibility: oc
    .route({
      method: 'GET',
      path: '/advertising_eligibility',
      tags: ['advertising_eligibility'],
      description:
        'This method allows developers to check the seller eligibility status for eBay advertising programs.',
      successDescription: 'Success',
    })
    .input(v.object({ program_types: v.optional(v.string()) }))
    .output(SellerEligibilityMultiProgramResponseSchema),
  getCustomPolicy: oc
    .route({
      method: 'GET',
      path: '/custom_policy/',
      tags: ['custom_policy'],
      description:
        'This method retrieves the list of custom policies specified by the <b>policy_types</b> query parameter for the selected eBay marketplace.<br/> <br/> <span class="tablenote"><strong>Note:</strong> The following eBay marketplaces support Custom Policies: <ul><li>Germany (EBAY_DE)</li> <li>Canada (EBAY_CA)</li> <li>Australia (EBAY_AU)</li> <li>United States (EBAY_US)</li> <li>France (EBAY_FR)</li></ul></span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div><br/><br/>For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ policy_types: v.optional(v.string()) }))
    .output(CustomPolicyResponseSchema),
  postCustomPolicy: oc
    .route({
      method: 'POST',
      path: '/custom_policy/',
      tags: ['custom_policy'],
      description:
        'This method creates a new custom policy in which a seller specifies their terms for complying with local governmental regulations. <br/><br/>Two Custom Policy types are supported: <ul><li>Product Compliance (PRODUCT_COMPLIANCE)</li> <li>Takeback (TAKE_BACK)</li></ul>Each Custom Policy targets a <b>policyType</b> and <b>eBay marketplace</b> combination. Multiple policies may be created as follows: <ul><li><b>Product Compliance</b>: a maximum of 10 policies per eBay marketplace may be created</li> <li><b>Takeback</b>: a maximum of 3 policies per eBay marketplace may be created</li></ul>A successful create policy call returns an HTTP status code of <b>201 Created</b> with the system-generated policy ID included in the <b>Location</b> response header.<br/><br/><b>Product Compliance Policy</b><br/><br/>Product Compliance policies disclose product information as required for regulatory compliance.<br/><br/><span class="tablenote"><strong>Note:</strong> A maximum of 10 Product Compliance policies per eBay marketplace may be created.</span> <br/><br/> <b>Takeback Policy</b><br/><br/>Takeback policies describe the seller\'s legal obligation to take back a previously purchased item when the buyer purchases a new one.<br/><br/><span class="tablenote"><strong>Note:</strong> A maximum of 3 Takeback policies per eBay marketplace may be created.</span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div>',
      successStatus: 201,
    })
    .input(CustomPolicyCreateRequestSchema)
    .output(v.object({})),
  getCustomPolicyCustomPolicyId: oc
    .route({
      method: 'GET',
      path: '/custom_policy/{custom_policy_id}',
      tags: ['custom_policy'],
      description:
        'This method retrieves the custom policy specified by the <b>custom_policy_id</b> path parameter for the selected eBay marketplace.<br/> <br/> <span class="tablenote"><strong>Note:</strong> The following eBay marketplaces support Custom Policies: <ul><li>Germany (EBAY_DE)</li> <li>Canada (EBAY_CA)</li> <li>Australia (EBAY_AU)</li> <li>United States (EBAY_US)</li> <li>France (EBAY_FR)</li></ul></span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div><br/><br/>For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ custom_policy_id: v.string() }))
    .output(CustomPolicySchema),
  putCustomPolicyCustomPolicyId: oc
    .route({
      method: 'PUT',
      path: '/custom_policy/{custom_policy_id}',
      tags: ['custom_policy'],
      description:
        'This method updates an existing custom policy specified by the <b>custom_policy_id</b> path parameter for the selected marketplace. This method overwrites the policy\'s <b>Name</b>, <b>Label</b>, and <b>Description</b> fields. Therefore, the complete, current text of all three policy fields must be included in the request payload even when one or two of these fields will not actually be updated.<br/> <br/>For example, the value for the <b>Label</b> field is to be updated, but the <b>Name</b> and <b>Description</b> values will remain unchanged. The existing <b>Name</b> and <b>Description</b> values, as they are defined in the current policy, must also be passed in. <br/><br/>A successful policy update call returns an HTTP status code of <b>204 No Content</b>.<br/><br/><span class="tablenote"><strong>Note:</strong> The following eBay marketplaces support Custom Policies: <ul><li>Germany (EBAY_DE)</li> <li>Canada (EBAY_CA)</li> <li>Australia (EBAY_AU)</li> <li>United States (EBAY_US)</li> <li>France (EBAY_FR)</li></ul></span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div><br/><br/>For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      successStatus: 204,
    })
    .input(
      v.object({
        custom_policy_id: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Details of the seller's specific policy and terms for this policy.<br/><br/><b>Max length:</b> 15,000",
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to detailed policy information.<br/><br/><b>Max length:</b> 65',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller, policy type, and eBay marketplace.<br /><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br/><br/><b>Max length:</b> 65',
            ),
          ),
        ),
      }),
    ),
  getFulfillmentPolicy: oc
    .route({
      method: 'GET',
      path: '/fulfillment_policy',
      tags: ['fulfillment_policy'],
      description:
        'This method retrieves all the fulfillment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string() }))
    .output(FulfillmentPolicyResponseSchema),
  postFulfillmentPolicy: oc
    .route({
      method: 'POST',
      path: '/fulfillment_policy/',
      tags: ['fulfillment_policy'],
      description:
        'This method creates a new fulfillment policy where the policy encapsulates seller\'s terms for fulfilling item purchases. Fulfillment policies include the shipment options that the seller offers to buyers.  <br/><br/>Each policy targets a specific eBay marketplace and a category group type, and you can create multiple policies for each combination. <br/><br/>A successful request returns the <b>getFulfillmentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>  <p><b>Using the eBay standard envelope service (eSE)</b></p>  <p>The eBay standard envelope service (eSE) is a domestic envelope service with tracking through eBay. This service applies to specific Trading Cards categories (not all categories are supported), and to Coins & Paper Money, Postcards, and Stamps. See <a href="/api-docs/sell/static/seller-accounts/using-the-ebay-standard-envelope-service.html" target="_blank">Using the eBay standard envelope (eSE) service</a>.</p>',
      successStatus: 201,
    })
    .input(FulfillmentPolicyRequestSchema)
    .output(SetFulfillmentPolicyResponseSchema),
  getFulfillmentPolicyGetByPolicyName: oc
    .route({
      method: 'GET',
      path: '/fulfillment_policy/get_by_policy_name',
      tags: ['fulfillment_policy'],
      description:
        'This method retrieves the details for a specific fulfillment policy. In the request, supply both the policy <code>name</code> and its associated <code>marketplace_id</code> as query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string(), name: v.string() }))
    .output(FulfillmentPolicySchema),
  getFulfillmentPolicyFulfillmentPolicyId: oc
    .route({
      method: 'GET',
      path: '/fulfillment_policy/{fulfillmentPolicyId}',
      tags: ['fulfillment_policy'],
      description:
        'This method retrieves the complete details of a fulfillment policy. Supply the ID of the policy you want to retrieve using the <b>fulfillmentPolicyId</b> path parameter.',
      successDescription: 'Success',
    })
    .input(v.object({ fulfillmentPolicyId: v.string() }))
    .output(FulfillmentPolicySchema),
  putFulfillmentPolicyFulfillmentPolicyId: oc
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
    .output(SetFulfillmentPolicyResponseSchema),
  deleteFulfillmentPolicyFulfillmentPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/fulfillment_policy/{fulfillmentPolicyId}',
      tags: ['fulfillment_policy'],
      description:
        'This method deletes a fulfillment policy. Supply the ID of the policy you want to delete in the <b>fulfillmentPolicyId</b> path parameter.',
      successStatus: 204,
    })
    .input(v.object({ fulfillmentPolicyId: v.string() })),
  getKyc: oc
    .route({
      method: 'GET',
      path: '/kyc',
      tags: ['kyc'],
      description:
        '<span class="tablenote"><b>Note:</b>This method was originally created to see which onboarding requirements were still pending for sellers being onboarded for eBay managed payments, but now that all seller accounts are onboarded globally, this method should now just returne an empty payload with a <code>204 No Content</code> HTTP status code. </span>',
    })
    .output(KycResponseSchema),
  getPaymentPolicy: oc
    .route({
      method: 'GET',
      path: '/payment_policy',
      tags: ['payment_policy'],
      description:
        'This method retrieves all the payment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string() }))
    .output(PaymentPolicyResponseSchema),
  postPaymentPolicy: oc
    .route({
      method: 'POST',
      path: '/payment_policy',
      tags: ['payment_policy'],
      description:
        'This method creates a new payment policy where the policy encapsulates seller\'s terms for order payments.  <br/><br/>Each policy targets a specific eBay marketplace and category group, and you can create multiple policies for each combination.  <br/><br/>A successful request returns the <b>getPaymentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>',
      successStatus: 201,
    })
    .input(PaymentPolicyRequestSchema)
    .output(SetPaymentPolicyResponseSchema),
  getPaymentPolicyGetByPolicyName: oc
    .route({
      method: 'GET',
      path: '/payment_policy/get_by_policy_name',
      tags: ['payment_policy'],
      description:
        'This method retrieves the details of a specific payment policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string(), name: v.string() }))
    .output(PaymentPolicySchema),
  getPaymentPolicyPaymentPolicyId: oc
    .route({
      method: 'GET',
      path: '/payment_policy/{payment_policy_id}',
      tags: ['payment_policy'],
      description:
        'This method retrieves the complete details of a payment policy. Supply the ID of the policy you want to retrieve using the <b>paymentPolicyId</b> path parameter.',
      successDescription: 'Success',
    })
    .input(v.object({ payment_policy_id: v.string() }))
    .output(PaymentPolicySchema),
  putPaymentPolicyPaymentPolicyId: oc
    .route({
      method: 'PUT',
      path: '/payment_policy/{payment_policy_id}',
      tags: ['payment_policy'],
      description:
        'This method updates an existing payment policy. Specify the policy you want to update using the <b>payment_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.',
    })
    .input(
      v.object({
        payment_policy_id: v.string(),
        categoryTypes: v.optional(
          v.pipe(
            v.array(CategoryTypeSchema),
            v.description(
              'This container is used to specify whether the payment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings.',
            ),
          ),
        ),
        deposit: v.optional(DepositSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A seller-defined description of the payment business policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
            ),
          ),
        ),
        fullPaymentDueIn: v.optional(TimeDurationSchema),
        immediatePay: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "This field should be included and set to <code>true</code> if the seller wants to require immediate payment from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer is using the 'Buy it Now' option</li><li>A deposit for a motor vehicle listing</li></ul><br /><b>Default:</b> False",
            ),
          ),
        ),
        marketplaceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the eBay marketplace to which this payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A seller-defined name for this payment business policy. Names must be unique for policies assigned to the same marketplace.<br /><br /><b>Max length:</b> 64',
            ),
          ),
        ),
        paymentInstructions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p class="tablenote"><b>Note:</b> DO NOT USE THIS FIELD. Payment instructions are no longer supported by payment business policies.</p>A free-form string field that allows sellers to add detailed payment instructions to their listings.',
            ),
          ),
        ),
        paymentMethods: v.optional(
          v.pipe(
            v.array(PaymentMethodSchema),
            v.description(
              '<p class="tablenote"><b>Note:</b> This field applies only when the seller needs to specify one or more offline payment methods. eBay now manages the electronic payment options available to buyers to pay for the item.</p>This array is used to specify one or more offline payment methods that will be accepted for payment that occurs off of eBay\'s platform.',
            ),
          ),
        ),
      }),
    )
    .output(SetPaymentPolicyResponseSchema),
  deletePaymentPolicyPaymentPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/payment_policy/{payment_policy_id}',
      tags: ['payment_policy'],
      description:
        'This method deletes a payment policy. Supply the ID of the policy you want to delete in the <b>paymentPolicyId</b> path parameter. ',
      successStatus: 204,
    })
    .input(v.object({ payment_policy_id: v.string() })),
  getPaymentsProgramMarketplaceIdPaymentsProgramType: oc
    .route({
      method: 'GET',
      path: '/payments_program/{marketplace_id}/{payments_program_type}',
      tags: ['payments_program'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method returns whether or not the user is opted-in to the specified payments program. Sellers opt-in to payments programs by marketplace and you use the <b>marketplace_id</b> path parameter to specify the marketplace of the status flag you want returned.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string(), payments_program_type: v.string() }))
    .output(PaymentsProgramResponseSchema),
  getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding: oc
    .route({
      method: 'GET',
      path: '/payments_program/{marketplace_id}/{payments_program_type}/onboarding',
      tags: ['onboarding'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method retrieves a seller\'s onboarding status for a payments program for a specified marketplace. The overall onboarding status of the seller and the status of each onboarding step is returned.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string(), payments_program_type: v.string() }))
    .output(PaymentsProgramOnboardingResponseSchema),
  getPrivilege: oc
    .route({
      method: 'GET',
      path: '/privilege',
      tags: ['privilege'],
      description:
        "This method retrieves the seller's current set of privileges, including whether or not the seller's eBay registration has been completed, as well as the details of their site-wide <b>sellingLimt</b> (the amount and quantity they can sell on a given day).",
      successDescription: 'Success',
    })
    .output(SellingPrivilegesSchema),
  getProgramGetOptedInPrograms: oc
    .route({
      method: 'GET',
      path: '/program/get_opted_in_programs',
      tags: ['program'],
      description:
        'This method gets a list of the seller programs that the seller has opted-in to.',
      successDescription: 'Success',
    })
    .output(ProgramsSchema),
  postProgramOptIn: oc
    .route({
      method: 'POST',
      path: '/program/opt_in',
      tags: ['program'],
      description:
        'This method opts the seller in to an eBay seller program. Refer to the <a href="/api-docs/sell/account/overview.html#opt-in" target="_blank">Account API overview</a> for information about available eBay seller programs.<br /><br /><span class="tablenote"><b>Note:</b> It can take up to 24-hours for eBay to process your request to opt-in to a Seller Program. Use the <a href="/api-docs/sell/account/resources/program/methods/getOptedInPrograms" target="_blank">getOptedInPrograms</a> call to check the status of your request after the processing period has passed.</span>',
      successDescription: 'Success',
    })
    .input(ProgramSchema)
    .output(v.object({})),
  postProgramOptOut: oc
    .route({
      method: 'POST',
      path: '/program/opt_out',
      tags: ['program'],
      description:
        'This method opts the seller out of a seller program to which you have previously opted-in to. Get a list of the seller programs you have opted-in to using the <b>getOptedInPrograms</b> call.',
      successDescription: 'Success',
    })
    .input(ProgramSchema)
    .output(v.object({})),
  getRateTable: oc
    .route({
      method: 'GET',
      path: '/rate_table',
      tags: ['rate_table'],
      description:
        'This method retrieves a seller\'s <i>shipping rate tables</i> for the country specified in the <b>country_code</b> query parameter. If you call this method without specifying a country code, the call returns all of the seller\'s shipping rate tables.  <br/><br/>The method\'s response includes a <b>rateTableId</b> for each table defined by the seller. This <b>rateTableId</b> value is used in add/revise item call or in create/update fulfillment business policy call to specify the shipping rate table to use for that policy\'s domestic or international shipping options. <br/><br/>This call currently supports getting rate tables related to the following marketplaces:<ul><li><code>EBAY_AU</code></li> <li><code>EBAY_CA</code></li> <li><code>EBAY_DE</code></li> <li><code>EBAY_ES</code></li> <li><code>EBAY_FR</code></li> <li><code>EBAY_GB</code></li> <li><code>EBAY_IT</code></li> <li><code>EBAY_US</code></li></ul>  <span class="tablenote"><b>Note:</b> Rate tables created with the Trading API might not have been assigned a <b>rateTableId</b> at the time of their creation. This method can assign and return <b>rateTableId</b> values for rate tables with missing IDs if you make a request using the <b>country_code</b> where the seller has defined rate tables.</span>  <br/><br/>Sellers can define up to 40 shipping rate tables for their account, which lets them set up different rate tables for each of the marketplaces they sell into. Go to <a href="https://www.ebay.com/ship/rt ">Shipping rate tables</a> in  <b>My eBay</b> to create and update rate tables.',
      successDescription: 'Success',
    })
    .input(v.object({ country_code: v.optional(v.string()) }))
    .output(RateTableResponseSchema),
  getReturnPolicy: oc
    .route({
      method: 'GET',
      path: '/return_policy',
      tags: ['return_policy'],
      description:
        'This method retrieves all the return policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string() }))
    .output(ReturnPolicyResponseSchema),
  postReturnPolicy: oc
    .route({
      method: 'POST',
      path: '/return_policy',
      tags: ['return_policy'],
      description:
        'This method creates a new return policy where the policy encapsulates seller\'s terms for returning items.  <br/><br/>Each policy targets a specific marketplace, and you can create multiple policies for each marketplace. Return policies are not applicable to motor-vehicle listings.<br/><br/>A successful request returns the <b>getReturnPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>',
      successStatus: 201,
    })
    .input(ReturnPolicyRequestSchema)
    .output(SetReturnPolicyResponseSchema),
  getReturnPolicyGetByPolicyName: oc
    .route({
      method: 'GET',
      path: '/return_policy/get_by_policy_name',
      tags: ['return_policy'],
      description:
        'This method retrieves the details of a specific return policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ marketplace_id: v.string(), name: v.string() }))
    .output(ReturnPolicySchema),
  getReturnPolicyReturnPolicyId: oc
    .route({
      method: 'GET',
      path: '/return_policy/{return_policy_id}',
      tags: ['return_policy'],
      description:
        'This method retrieves the complete details of the return policy specified by the <b>returnPolicyId</b> path parameter.',
      successDescription: 'Success',
    })
    .input(v.object({ return_policy_id: v.string() }))
    .output(ReturnPolicySchema),
  putReturnPolicyReturnPolicyId: oc
    .route({
      method: 'PUT',
      path: '/return_policy/{return_policy_id}',
      tags: ['return_policy'],
      description:
        'This method updates an existing return policy. Specify the policy you want to update using the <b>return_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.',
    })
    .input(
      v.object({
        return_policy_id: v.string(),
        categoryTypes: v.optional(
          v.pipe(
            v.array(CategoryTypeSchema),
            v.description(
              'This container indicates which category group that the return policy applies to.<br/><br/><span class="tablenote"><b>Note</b>: Return business policies are not applicable to motor vehicle listings, so the <b>categoryTypes.name</b> value must be set to <code>ALL_EXCLUDING_MOTORS_VEHICLES</code> for return business policies.</span>',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A seller-defined description of the return business policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
            ),
          ),
        ),
        extendedHolidayReturnsOffered: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p class="tablenote"><span  style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer supports extended holiday returns. Any value supplied in this field is neither read nor returned.</p> ',
            ),
          ),
        ),
        internationalOverride: v.optional(InternationalReturnOverrideTypeSchema),
        marketplaceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the eBay marketplace to which this return business policy applies.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A seller-defined name for this return business policy. Names must be unique for policies assigned to the same marketplace. <br/><br/><b>Max length</b>: 64',
            ),
          ),
        ),
        refundMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This value indicates the refund method that will be used by the seller for buyer returns.<p class="tablenote"><span  style="color: #dd1e31;"><b>Important!</b></span> If this field is not included in a return business policy, it will default to MONEY_BACK.</p> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/account/types/api:RefundMethodEnum\'>eBay API documentation</a>',
            ),
          ),
        ),
        restockingFeePercentage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p class="tablenote"><span  style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer allows sellers to charge a restocking fee for buyer remorse returns. If this field is included, it is ignored.</p>',
            ),
          ),
        ),
        returnInstructions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This text-based field provides more details on seller-specified return instructions. <p class="tablenote"><span  style="color: #dd1e31;"><b>Important!</b></span> This field is no longer supported on many eBay marketplaces. To see if a marketplace and eBay category does support this field, call <a href="/api-docs/sell/metadata/resources/marketplace/methods/getReturnPolicies">getReturnPolicies</a> method of the <b>Metadata API</b>. Then you will look for the <b>policyDescriptionEnabled</b> field with a value of <code>true</code> for the eBay category.</span></p><br/><b>Max length</b>: 5000 (8000 for DE)',
            ),
          ),
        ),
        returnMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field can be used if the seller is willing and able to offer a replacement item as an alternative to 'Money Back'. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnMethodEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        returnPeriod: v.optional(TimeDurationSchema),
        returnShippingCostPayer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>.  <br/><br/>Depending on the return policy and specifics of the return, either the buyer or the seller can be responsible for the return shipping costs. Note that the seller is always responsible for return shipping costs for SNAD-related issues.  <br/><br/>This field is conditionally required if <b>returnsAccepted</b> is set to <code>true</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnShippingCostPayerEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        returnsAccepted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to <code>true</code>, the seller accepts returns. <p><span class="tablenote"><strong>Note:</strong>Top-Rated sellers must accept item returns and the <b>handlingTime</b> should be set to zero days or one day for a listing to receive a Top-Rated Plus badge on the View Item or search result pages. For more information on eBay\'s Top-Rated seller program, see <a href="http://pages.ebay.com/help/sell/top-rated.html ">Becoming a Top Rated Seller and qualifying for Top Rated Plus benefits</a>.</span></p>',
            ),
          ),
        ),
      }),
    )
    .output(SetReturnPolicyResponseSchema),
  deleteReturnPolicyReturnPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/return_policy/{return_policy_id}',
      tags: ['return_policy'],
      description:
        'This method deletes a return policy. Supply the ID of the policy you want to delete in the <b>returnPolicyId</b> path parameter.',
      successStatus: 204,
    })
    .input(v.object({ return_policy_id: v.string() })),
  getSalesTax: oc
    .route({
      method: 'GET',
      path: '/sales_tax',
      tags: ['sales_tax'],
      description:
        'Use this call to retrieve all sales tax table entries that the seller has defined for a specific country. All four response fields will be returned for each tax jurisdiction that matches the search criteria. <br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
      successDescription: 'Success',
    })
    .input(v.object({ country_code: v.string() }))
    .output(SalesTaxesSchema),
  getSalesTaxCountryCodeJurisdictionId: oc
    .route({
      method: 'GET',
      path: '/sales_tax/{countryCode}/{jurisdictionId}',
      tags: ['sales_tax'],
      description:
        'This call gets the current sales tax table entry for a specific tax jurisdiction. Specify the jurisdiction to retrieve using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters. All four response fields will be returned if a sales tax entry exists for the tax jurisdiction. Otherwise, the response will be returned as empty.<br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
      successDescription: 'Success',
    })
    .input(v.object({ countryCode: v.string(), jurisdictionId: v.string() }))
    .output(SalesTaxSchema),
  putSalesTaxCountryCodeJurisdictionId: oc
    .route({
      method: 'PUT',
      path: '/sales_tax/{countryCode}/{jurisdictionId}',
      tags: ['sales_tax'],
      description:
        "This method creates or updates a sales tax table entry for a jurisdiction. Specify the tax table entry you want to configure using the two path parameters: <b>countryCode</b> and <b>jurisdictionId</b>.  <br/><br/>A tax table entry for a jurisdiction is comprised of two fields: one for the jurisdiction's sales-tax rate and another that's a boolean value indicating whether or not shipping and handling are taxed in the jurisdiction.  <br/><br/>You can set up <i>tax tables</i> for countries that support different <i>tax jurisdictions</i>. Currently, only Canada, India, and the US support separate tax jurisdictions. If you sell into any of these countries, you can set up tax tables for any of the country's jurisdictions. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.  <br/><br/>For details on using this call, see <a href=\"/api-docs/sell/static/seller-accounts/tax-tables.html\">Establishing sales-tax tables</a>. <br/><br/><span class=\"tablenote\"><b>Important!</b> In the US, eBay now 'collects and remits' sales tax for every US state except for Missouri (and a few US territories), so sellers can no longer configure sales tax rates for any states except Missouri. With eBay 'collect and remit', eBay calculates the sales tax, collects the sales tax from the buyer, and remits the sales tax to the tax authorities at the buyer's location.</span>",
      successStatus: 204,
    })
    .input(
      v.object({
        countryCode: v.string(),
        jurisdictionId: v.string(),
        salesTaxPercentage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is used to set the sales tax rate for the tax jurisdiction set in the call URI. When applicable to an order, this sales tax rate will be applied to sales price. The <b>shippingAndHandlingTaxed</b> value will indicate whether or not sales tax is also applied to shipping and handling charges<br><br>Although it is a string, a percentage value is set here, such as <code>7.75</code>.',
            ),
          ),
        ),
        shippingAndHandlingTaxed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "This field is set to <code>true</code> if the seller wishes to apply sales tax to shipping and handling charges, and not just the total sales price of the order. Otherwise, this field's value should be set to <code>false</code>.",
            ),
          ),
        ),
      }),
    ),
  deleteSalesTaxCountryCodeJurisdictionId: oc
    .route({
      method: 'DELETE',
      path: '/sales_tax/{countryCode}/{jurisdictionId}',
      tags: ['sales_tax'],
      description:
        'This call deletes a sales tax table entry for a jurisdiction. Specify the jurisdiction to delete using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ countryCode: v.string(), jurisdictionId: v.string() })),
  getSubscription: oc
    .route({
      method: 'GET',
      path: '/subscription',
      tags: ['subscription'],
      description:
        'This method retrieves a list of subscriptions associated with the seller account.',
      successDescription: 'Success',
    })
    .input(v.object({ limit: v.optional(v.string()), continuation_token: v.optional(v.string()) }))
    .output(SubscriptionResponseSchema),
}
