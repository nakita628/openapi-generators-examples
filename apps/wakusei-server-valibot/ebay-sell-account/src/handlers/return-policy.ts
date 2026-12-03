import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CategoryTypeSchema,
  InternationalReturnOverrideTypeSchema,
  ReturnPolicyRequestSchema,
  ReturnPolicyResponseSchema,
  ReturnPolicySchema,
  SetReturnPolicyResponseSchema,
  TimeDurationSchema,
} from '../components'

export const getReturnPolicy = os
  .route({
    method: 'GET',
    path: '/return_policy',
    tags: ['return_policy'],
    description:
      'This method retrieves all the return policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ marketplace_id: v.string() }))
  .output(ReturnPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReturnPolicy = os
  .route({
    method: 'POST',
    path: '/return_policy',
    tags: ['return_policy'],
    description:
      'This method creates a new return policy where the policy encapsulates seller\'s terms for returning items.  <br/><br/>Each policy targets a specific marketplace, and you can create multiple policies for each marketplace. Return policies are not applicable to motor-vehicle listings.<br/><br/>A successful request returns the <b>getReturnPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>',
    successStatus: 201,
  })
  .input(ReturnPolicyRequestSchema)
  .output(SetReturnPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReturnPolicyGetByPolicyName = os
  .route({
    method: 'GET',
    path: '/return_policy/get_by_policy_name',
    tags: ['return_policy'],
    description:
      'This method retrieves the details of a specific return policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ marketplace_id: v.string(), name: v.string() }))
  .output(ReturnPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReturnPolicyReturnPolicyId = os
  .route({
    method: 'GET',
    path: '/return_policy/{return_policy_id}',
    tags: ['return_policy'],
    description:
      'This method retrieves the complete details of the return policy specified by the <b>returnPolicyId</b> path parameter.',
    successDescription: 'Success',
  })
  .input(v.object({ return_policy_id: v.string() }))
  .output(ReturnPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReturnPolicyReturnPolicyId = os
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
  .output(SetReturnPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReturnPolicyReturnPolicyId = os
  .route({
    method: 'DELETE',
    path: '/return_policy/{return_policy_id}',
    tags: ['return_policy'],
    description:
      'This method deletes a return policy. Supply the ID of the policy you want to delete in the <b>returnPolicyId</b> path parameter.',
    successStatus: 204,
  })
  .input(v.object({ return_policy_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
