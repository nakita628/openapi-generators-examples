import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CategoryTypeSchema,
  DepositSchema,
  PaymentMethodSchema,
  PaymentPolicyRequestSchema,
  PaymentPolicyResponseSchema,
  PaymentPolicySchema,
  SetPaymentPolicyResponseSchema,
  TimeDurationSchema,
} from '../components'

export const getPaymentPolicy = os
  .route({
    method: 'GET',
    path: '/payment_policy',
    tags: ['payment_policy'],
    description:
      'This method retrieves all the payment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ marketplace_id: v.string() }))
  .output(PaymentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentPolicy = os
  .route({
    method: 'POST',
    path: '/payment_policy',
    tags: ['payment_policy'],
    description:
      'This method creates a new payment policy where the policy encapsulates seller\'s terms for order payments.  <br/><br/>Each policy targets a specific eBay marketplace and category group, and you can create multiple policies for each combination.  <br/><br/>A successful request returns the <b>getPaymentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>',
    successStatus: 201,
  })
  .input(PaymentPolicyRequestSchema)
  .output(SetPaymentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentPolicyGetByPolicyName = os
  .route({
    method: 'GET',
    path: '/payment_policy/get_by_policy_name',
    tags: ['payment_policy'],
    description:
      'This method retrieves the details of a specific payment policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ marketplace_id: v.string(), name: v.string() }))
  .output(PaymentPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentPolicyPaymentPolicyId = os
  .route({
    method: 'GET',
    path: '/payment_policy/{payment_policy_id}',
    tags: ['payment_policy'],
    description:
      'This method retrieves the complete details of a payment policy. Supply the ID of the policy you want to retrieve using the <b>paymentPolicyId</b> path parameter.',
    successDescription: 'Success',
  })
  .input(v.object({ payment_policy_id: v.string() }))
  .output(PaymentPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentPolicyPaymentPolicyId = os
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
  .output(SetPaymentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentPolicyPaymentPolicyId = os
  .route({
    method: 'DELETE',
    path: '/payment_policy/{payment_policy_id}',
    tags: ['payment_policy'],
    description:
      'This method deletes a payment policy. Supply the ID of the policy you want to delete in the <b>paymentPolicyId</b> path parameter. ',
    successStatus: 204,
  })
  .input(v.object({ payment_policy_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
