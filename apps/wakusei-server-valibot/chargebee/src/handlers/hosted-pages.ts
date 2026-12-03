import { os } from '@orpc/server'
import * as v from 'valibot'
import { HostedPageSchema } from '../components'

export const postHostedPagesCheckoutOneTimeForItems = os
  .route({
    method: 'POST',
    path: '/hosted_pages/checkout_one_time_for_items',
    tags: ['hosted_pages'],
    summary: 'Checkout charge-items and one-time charges',
    description:
      'Create a Chargebee hosted page to accept payment details from a customer and checkout [charge-items](/docs/api/items) and [one-time charges](/docs/api/invoices/create-invoice-for-items-and-one-time-charges).\n\nThe following steps describe how best to use this API:\n\n1. Call this endpoint, providing [item prices](/docs/api/item_prices), [charges](/docs/api/items), [coupons](/docs/api/coupons) and a host of other details such as billing and shipping addresses of the customer, to be prefilled on the checkout page. You may also provide `pass_thru_content` containing information and IDs from your systems that must be associated with the checkout page.\n2. Send the customer to the Checkout `url` received in the response.\n3. Once they complete checkout, the set of charge-items and one-time charges are automatically invoiced against the respective `customer` record in Chargebee, and they are redirected to the `redirect_url` with the `id` and `state` attributes passed as query string parameters.\n4. [Retrieve the hosted page](/docs/api/hosted_pages/retrieve-a-hosted-page) at this stage to get the invoice details.\n\n#### Customer resource lookup and creation\n\nWhen [customer[id]](/docs/api/hosted_pages/checkout-charge-items-and-one-time-charges) is provided for this operation, it is looked up by Chargebee, and if found, the hosted_page is created for it. If not found, a new customer resource is created with an autogenarated ID, and the hosted_page is created.\n\n##### Multiple business entities\n\nIf multiple [business entities](/docs/api/advanced-features) are created for the site, the customer resource lookup and creation happen within the [context](/docs/api/advanced-features) of the business entity [specified](/docs/api/advanced-features#mbe-header-main) in this API call. If no business entity is specified, the customer resource lookup is performed within the [site context](/docs/api/advanced-features) , and if not found, the resource is created for the [default business entity](/docs/api/advanced-features) of the site.\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesExtendSubscription = os
  .route({
    method: 'POST',
    path: '/hosted_pages/extend_subscription',
    tags: ['hosted_pages'],
    summary: 'Extend subscription',
    description:
      'This API generates a hosted page URL to extend the billing cycle of a subscription.\n\nUse one of the following methods to open the hosted page:\n\n* **In-app modal** : Use Chargebee.js [`openCheckout()`](https://www.chargebee.com/docs/js/cbinstanceobj-api-ref#opencheckout-options) to open the hosted page in a modal popup in your website or application.\n* **Standalone page** : Redirect the customer to the hosted page `url`.\n\nDo not embed the hosted page in your own [iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe).\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesEvents = os
  .route({
    method: 'POST',
    path: '/hosted_pages/events',
    tags: ['hosted_pages'],
    summary: 'Notify an event',
    description:
      'Use this API to notify Chargebee about important events that occur on your web pages, such as subscription cancellations. An event contains data about affected resources and additional details such as when the change occurred.\n',
  })
  .output(
    v.pipe(
      v.object({
        success: v.pipe(
          v.boolean(),
          v.description('Event was processed successfully.\n'),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesCheckoutGiftForItems = os
  .route({
    method: 'POST',
    path: '/hosted_pages/checkout_gift_for_items',
    tags: ['hosted_pages'],
    summary: 'Checkout gift subscription for items',
    description:
      "Creates a hosted page for a customer (called the gifter) to gift a subscription to another customer (called the receiver).\n\n#### Gifter customer resource lookup and creation\n\nWhen [gifter[customer_id]](/docs/api/hosted_pages/checkout-gift-subscription-for-items#gifter_customer_id) is provided, it is looked up in Chargebee when the gifter completes the hosted page checkout. If not found, a new customer resource is created with this ID.\n\n##### Multiple business entities\n\nIf multiple [business entities](/docs/api/advanced-features) are created for the site, the lookup and creation of the gifter customer resource happen within the [context](/docs/api/advanced-features) of the business entity specified in this API call. If no business entity is [specified](/docs/api/advanced-features#mbe-header-main), the customer resource lookup is performed within the [site context](/docs/api/advanced-features), and if not found, the resource is created for the [default business entity](/docs/api/advanced-features) of the site.\n\n#### Gift receiver customer resource lookup and creation\n\nOnce the gifter checks out using the hosted page returned by this endpoint, Chargebee checks if a customer resource with the receiver's email address exists. The first such customer record is considered the receiver's customer resource. A new customer resource is created for the receiver if none are found.\n\n##### Multiple business entities\n\nIf multiple [business entities](/docs/api/advanced-features) are created for the site, the lookup and creation of the gift receiver's customer resource happen within the [context](/docs/api/advanced-features) of the business entity of the gifter\n",
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHostedPages = os
  .route({
    method: 'GET',
    path: '/hosted_pages',
    tags: ['hosted_pages'],
    summary: 'List hosted pages',
    description: 'This API retrieves the list of hosted page resources.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['Edi69nxpu6BeGBd9Fjcd0tqCSwb0sRcuKa'], deprecated: false }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]),
                v.description(
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]),
                v.description(
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]),
                v.description(
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist([
                  'checkout_new',
                  'checkout_existing',
                  'manage_payment_sources',
                  'collect_now',
                  'extend_subscription',
                  'checkout_one_time',
                  'pre_cancel',
                  'view_voucher',
                  'accept_quote',
                ]),
                v.description(
                  '* `checkout_new` - Checkout new Subscription\n* `checkout_existing` - Checkout existing Subscription\n* `update_card` - **(Deprecated)** Update Card for a Customer\n* `update_payment_method` - **(Deprecated)** Update Payment Method for a Customer\n* `manage_payment_sources` - Manage Payments for a customer\n* `collect_now` - Collect Unpaid Invoices for a Customer\n* `extend_subscription` - To extend a Subscription period\n* `checkout_one_time` - Checkout one time\n* `pre_cancel` - This hosted page is used to help retain customers when they attempt to cancel their account or subscription.\n* `view_voucher` - View Details of a voucher\n* `accept_quote` - Accept Quote',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['checkout_new'], deprecated: false }),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged']),
                v.description(
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged']),
                v.description(
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged']),
                v.description(
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['created', 'requested', 'succeeded', 'cancelled', 'acknowledged']),
                v.description(
                  '* `created` - Indicates the hosted page is just created.\n* `requested` - Indicates the hosted page is requested by the website\n* `succeeded` - Indicates the hosted page is successfully submitted by the user and response is sent to the return url.\n* `cancelled` - Indicates the page is cancelled by the end user after requesting it.\n* `failed` - **(Deprecated)** Indicates the page submition is failed and response is sent to the return url.\n* `acknowledged` - Indicates the succeeded hosted page is acknowledged.',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['succeeded'], deprecated: false }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1490784813'], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                hosted_page: v.pipe(
                  HostedPageSchema,
                  v.description('Resource object representing hosted_page'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesViewVoucher = os
  .route({
    method: 'POST',
    path: '/hosted_pages/view_voucher',
    tags: ['hosted_pages'],
    summary: 'Create a hosted page to view Boleto vouchers',
    description:
      'Creates a `hosted_page`\nresource of type, `view_voucher`\n. When your end customers choose the Boleto payment method, you can generate a voucher for their pending invoice. Using this API, you can create a voucher_detail hosted page for your customers and email them a link to this hosted page. Your customers can review the voucher details on the page by clicking the link in the email.\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesCollectNow = os
  .route({
    method: 'POST',
    path: '/hosted_pages/collect_now',
    tags: ['hosted_pages'],
    summary: 'Collect now',
    description:
      "This API generates a hosted page URL to collect due payments for the customer.\n\nOpen the hosted page in a new browser tab or window using the `url` from this API's response. Do not embed it in your own [iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe).  \n**`openCheckout()` not supported**\n\nThe Chargebee.js [`openCheckout()`](https://www.chargebee.com/docs/js/cbinstanceobj-api-ref#opencheckout-options) function does not support Collect Now hosted pages. To open a Collect Now page, open the `url` from this API's response in a new browser tab or window (for example, `window.open(response.hosted_page.url, '_blank')`).\n",
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesAcceptQuote = os
  .route({
    method: 'POST',
    path: '/hosted_pages/accept_quote',
    tags: ['hosted_pages'],
    summary: 'Accept a quote',
    description:
      'This API generates a hosted page URL for the customer to accept a quote. If the hosted page URL has expired, a new URL will be generated automatically.  \n* Customers with existing subscriptions can generate a quote for new subscriptions. However, Hosted page URL to accept a quote cannot be generated for new subscriptions in V1 and V2 hosted pages.\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesCheckoutNewForItems = os
  .route({
    method: 'POST',
    path: '/hosted_pages/checkout_new_for_items',
    tags: ['hosted_pages'],
    summary: 'Create checkout for a new subscription',
    description:
      "Create a Chargebee hosted page to accept payment details from a customer and checkout a new subscription.\nThe following steps describe how best to use this API:\nCall this endpoint, providing [item prices](/docs/api/item_prices), [coupons](/docs/api/coupons) and a host of other details such as billing and shipping addresses to be prefilled for the customer on the checkout page. You may also provide `pass_thru_content` containing information and IDs from your systems that must be associated with the checkout page.  \n**Warning**\nThe first item price in the list (parameter `subscription_items[item_price_id][0]`) must be an `item_price` of [item_type](/docs/api/item_prices/item_price-object#item_type) `plan`.\n\n* Send the customer to the Checkout `url` received in the response.\n* Once they complete checkout, a new subscription is automatically created and the customer is redirected to the `redirect_url` with the `id` and `state` attributes passed as query string parameters. Although the customer will be redirected to the `redirect_url` after successful checkout, we do not recommend relying on it for completing critical post-checkout actions. This is because redirection may not happen due to unforeseen reasons. Chargebee recommends listening to appropriate webhooks such as [subscription_created](/docs/api/events) or [invoice_generated](/docs/api/events) to verify a successful checkout.\n* [Retrieve the hosted page](/docs/api/hosted_pages/retrieve-a-hosted-page) at this stage to get the subscription and invoice details.\n\n#### Customer resource lookup and creation\n\nWhen the [customer[id]](/docs/api/hosted_pages/create-checkout-for-a-new-subscription#customer_id) parameter is provided and if a customer resource with the ID is found to be already created in Chargebee, the subscription is created under that customer resource. If not found, then a new customer resource is created with an autogenarated ID and the subscription is created under it.\n\n##### Multiple business entities\n\nIf multiple [business entities](/docs/api/advanced-features#mbe-header-main) are created for the site, the customer resource lookup and creation happen within the [context](/docs/api/business_entities#mbe-terms) of the business entity [specified](/docs/api/advanced-features#mbe-header-main) in this API call. If no business entity is specified, the customer resource lookup is performed within the [site context](/docs/api/business_entities#mbe-terms), and if not found, the resource is created for the [default business entity](/docs/api/business_entities#mbe-terms) of the site.  \n\n### Use Cases\n\n#### Billing address editing\n\nThe `billing_address` cannot be edited by the user during the Checkout session in either of the following cases:\n\n* When the [`billing_address`](/docs/api/customers#billing_address) attribute for the `customer` resource is already set.\n* You pass all mandatory `billing_address` fields via this API.\n\nIn such cases, to allow customers to update their billing address, use one of the following options:\n\n##### Chargebee Hosted Pages\n\n* Integrate [Chargebee.js](https://www.chargebee.com/docs/js/cbportal-api-ref) into your website or application. Use the [`openSection()`](https://www.chargebee.com/docs/js/cbportal-api-ref#opensection-options-callbacks) function with `options.sectionType` set to `ADDRESS` to display the Customer Portal's address section.\n* Integrate the [Customer Portal](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/portal-integration) into your website or application. The Portal enables customers to manage their address information.\n\n##### Customer API\n\n* Use the [Update billing info API](/docs/api/customers/update-billing-info-for-a-customer) and provide the appropriate `billing_address` parameters.\n",
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesClaimGift = os
  .route({
    method: 'POST',
    path: '/hosted_pages/claim_gift',
    tags: ['hosted_pages'],
    summary: 'Claim a gift subscription',
    description: 'This API generates a hosted page URL to claim a gifted subscription.\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesCheckoutExistingForItems = os
  .route({
    method: 'POST',
    path: '/hosted_pages/checkout_existing_for_items',
    tags: ['hosted_pages'],
    summary: 'Create checkout to update a subscription',
    description:
      "Create a Chargebee hosted page to accept payment details from a customer and checkout to update the subscription.\n\nThe following steps describe how best to use this API:\n\nProvide [item prices](/docs/api/item_prices), [coupons](/docs/api/coupons) and a host of other details such as billing and shipping addresses to be prefilled for the customer on the checkout page. You may also provide `pass_thru_content` containing information and IDs from your systems that must be associated with the checkout page.  \n**Warning**\nThe first item price in the list (parameter `subscription_items[item_price_id][0]`) must be an `item_price` of [item_type](/docs/api/item_prices/item_price-object#item_type) `plan`.\n\n* Send the customer to the Checkout `url` received in the response. They can now add a payment method or use an existing one, to complete the checkout.\n\n* The subscription is updated and the customer is redirected to the `redirect_url` with the `id` and `state` attributes passed as query string parameters.\n\n  Although the customer will be redirected to the `redirect_url` after successful checkout, we do not recommend relying on it for completing critical post-checkout actions. This is because redirection may not happen due to unforeseen reasons. Chargebee recommends listening to appropriate webhooks such as [subscription_created](/docs/api/events) or [invoice_generated](/docs/api/events) to verify a successful checkout.\n\n* [Retrieve the hosted page](/docs/api/hosted_pages/retrieve-a-hosted-page) at this stage to get the subscription and invoice details.\n\n### Impacts\n\n**#### Subscription and Ramps: Impact on existing scheduled changes**  \n* If the subscription has existing scheduled changes, the behavior depends on whether [Ramps](/docs/api/ramps) are enabled:\n  * **Ramps disabled**: Any existing scheduled change on the subscription is deleted.\n  * **Ramps enabled with compatibility mode** :\n    * If only one ramp is present:\n      * If the ramp was created using this API, the ramp is deleted.\n      * If the ramp was created using the [Create a ramp API](/docs/api/ramps/create-a-ramp), and the date-time of the new change is before the date-time of the ramp, then the ramp is moved to `draft` status if the [auto-draft conditions](/docs/api/ramps/ramp-object#auto-draft) are met.\n    * If multiple ramps are present: all ramps after the date-time of the new change are moved to `draft` status if the [auto-draft conditions](/docs/api/ramps/ramp-object#auto-draft) are met.\n* For more details, see [Ramps API compatibility mode](/docs/api/subscriptions#ramps-compat-mode).  \n\n### Use Cases\n\n#### Edit billing address\n\nIf the [`billing_address`](/docs/api/customers#billing_address) attribute for the `customer` resource is already set, then the `billing_address` cannot be edited by the user during the Checkout session. To allow customers to update their billing address, use one of the following options:\n\n##### Chargebee Hosted Pages\n\n* Integrate [Chargebee.js](https://www.chargebee.com/docs/js/cbportal-api-ref) into your website or application. Use the [`openSection()`](https://www.chargebee.com/docs/js/cbportal-api-ref#opensection-options-callbacks) function with `options.sectionType` set to `ADDRESS` to display the Customer Portal's address section.\n* Integrate the [Customer Portal](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/portal-integration) into your website or application. The Portal enables customers to manage their address information.\n\n##### Customer API\n\n* Use the [Update billing info API](/docs/api/customers/update-billing-info-for-a-customer) and provide the appropriate `billing_address` parameters.\n",
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesPreCancel = os
  .route({
    method: 'POST',
    path: '/hosted_pages/pre_cancel',
    tags: ['hosted_pages'],
    summary: 'Create a pre-cancel hosted page',
    description:
      'Creates a `hosted_page`\nresource of `type`\n`pre_cancel`\n. Route canceling users to this page to provide them a retention experience and start saving revenue.\nThe hosted page is created in accordance with the retention experience [configured in the Chargebee Growth app](https://www.chargebee.com/docs/growth/experiences/setting-up-cancel-pages)\n, along with the data provided as input to this endpoint. Call the endpoint before your customer clicks the **Cancel**\nbutton, and when they do, route them to the [url](/docs/api/hosted_pages/hosted_page-object#url)\nin the endpoint response.\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesHostedPageIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/hosted_pages/{hosted-page-id}/acknowledge',
    tags: ['hosted_pages'],
    summary: 'Acknowledge a hosted page',
    description:
      'When a hosted page is successfully completed by the user and processed by Chargebee, its [`state`](/docs/api/hosted_pages/hosted_page-object#state)\nis automatically changed to `succeeded`\n. Acknowledging a hosted page confirms that you have moved the customer details from Chargebee into your system and are ready to fulfill it. This API is used to acknowledge the hosted page in `succeeded`\nstate and change its state to `acknowledged`\n.\n\n**Note:**\nThe hosted page status must be succeeded for this API call to be allowed.\n',
  })
  .input(v.object({ 'hosted-page-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesRetrieveAgreementPdf = os
  .route({
    method: 'POST',
    path: '/hosted_pages/retrieve_agreement_pdf',
    tags: ['hosted_pages'],
    summary: 'Retrieve direct debit agreement PDF',
    description:
      'This is applicable only for Direct Debit via SEPA, Bacs, Bg Autogiro, BECS (for both Australia and New Zealand) and PAD. For Direct Debit, the customer needs to accept an agreement that allows the merchant to debit their bank account. This agreement PDF allows you to easily display scheme-rules compliant Direct Debit mandates to your customers.\n\nThis API retrieves the redirect link to the corresponding agreement for customers. The agreement PDF can be your "Thank You" page or sent by email to customers. Communicating this PDF to your customers is mandatory.\n\nCustomer locale is used to generate the PDF in the required language. If a customer language is not supported, the PDF is generated in English. Checkout the [list of languages](https://developer.gocardless.com/api-reference/#mandate-pdfs-create-a-mandate-pdf) supported by GoCardless.\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHostedPagesHostedPageId = os
  .route({
    method: 'GET',
    path: '/hosted_pages/{hosted-page-id}',
    tags: ['hosted_pages'],
    summary: 'Retrieve a hosted page',
    description:
      "When you retrieve a hosted page whose `status` is `successful`, the `content` attribute has the following objects based on the `type` of the hosted page.  \n\n|---------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| **`type` of hosted page** | **`content` attribute constituents**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |\n| `checkout_new`            | * `customer`: the object representing the details of the [Customer](/docs/api/customers/customer-object) for whom the subscription was created. * `subscription`: the new Subscription object created. * `card`: the [Card](/docs/api/cards/card-object) object if the [payment method](/docs/api/customers/customer-object#payment_method) `type` used was `card`. * `invoice`: the Invoice object, if an invoice was generated.                                                                                                                                                           |\n| `checkout_existing`       | * `customer`: the object representing the details of the [Customer](/docs/api/customers/customer-object) whose subscription was changed. * `subscription`: the updated Subscription object created. * `card`: the [Card](/docs/api/cards/card-object) object if the [payment method](/docs/api/customers/customer-object#payment_method) `type` used was `card`. * `invoice`: the Invoice object, if an invoice was generated for the subscription change.                                                                                                                                  |\n| `update_payment_method`   | * `customer`: the object representing the details of the [Customer](/docs/api/customers/customer-object) whose subscription was changed. * `card`: the [Card](/docs/api/cards/card-object) object if the new [payment method](/docs/api/customers/customer-object#payment_method) added was of `type` `card`.                                                                                                                                                                                                                                                                               |\n| `pre_cancel`              | `retention`: Use the `bypass` flag in this object to route the cancellation flow to the merchants' portal or the Chargebee Retention.- If `bypass` flag is `true`, you should route the end-customers to your native cancellation flow. * If the `bypass` flag is `false`, you should route the end-customers to the hosted page URL. **Note:** Retention is currently in `beta`. To enable Retention, [Contact Support.](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) |\n| `collect_now`             | * `transactions`: this object should contain a list of [transactions](/docs/api/transactions/transaction-object) triggered from the `collect_now` hosted page. Each transaction in the list should be represented as an array that includes relevant information about the transaction, such as transaction ID, customer ID, amount, currency, payment method, and any other relevant details. * `customer`: this object should contain the customer record associated with the transaction. The key, `customer_id` is used to link the transaction to the corresponding customer record.   |\n\n",
  })
  .input(v.object({ 'hosted-page-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHostedPagesManagePaymentSources = os
  .route({
    method: 'POST',
    path: '/hosted_pages/manage_payment_sources',
    tags: ['hosted_pages'],
    summary: 'Manage payment sources',
    description:
      'This API generates a hosted page URL to add new or update existing payment sources for the customer.\n\nUse one of the following methods to open the hosted page:\n\n* **In-app modal** : Use Chargebee.js [`openCheckout()`](https://www.chargebee.com/docs/js/cbinstanceobj-api-ref#opencheckout-options) to open the hosted page in a modal popup in your website or application.\n* **Standalone page** : Redirect the customer to the hosted page `url`.\n\nDo not embed the hosted page in your own [iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe).\n',
  })
  .output(
    v.pipe(
      v.object({
        hosted_page: v.pipe(
          HostedPageSchema,
          v.description('Resource object representing hosted_page\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
