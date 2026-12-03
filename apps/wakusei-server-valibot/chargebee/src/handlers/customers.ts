import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CardSchema,
  ContactSchema,
  CustomerEntitlementSchema,
  CustomerSchema,
  EmailLogSchema,
  EstimateSchema,
  HierarchySchema,
  InvoiceSchema,
  PaymentSourceSchema,
  PaymentVoucherSchema,
  QuoteSchema,
  QuotedRampSchema,
  QuotedSubscriptionSchema,
  ResourceMigrationSchema,
  SubscriptionSchema,
  ThirdPartyPaymentMethodSchema,
  TransactionSchema,
  UnbilledChargeSchema,
} from '../components'

export const postCustomersCustomerIdImportForItems = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/import_for_items',
    tags: ['customers'],
    summary: 'Import a subscription',
    description:
      'Imports a [subscription](/docs/api/subscriptions) for an existing [customer](/docs/api/customers).\n\nUse this operation when migrating subscriptions from another billing system.  \n\n### Prerequisites \\& Constraints\n\nIf you are calling this operation on your live site, ensure you have [requested Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable it; otherwise the API may return an "API not enabled" error.  \n\n### Impacts\n\n**Subscription**  \nA subscription is created for the customer with the details provided in the request.  \n**Invoice and payment**  \nWhen `create_current_term_invoice` is `true`, an invoice is created for the current term.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
        invoice: v.optional(
          v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdSubscriptionForItems = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/subscription_for_items',
    tags: ['customers'],
    summary: 'Create a subscription',
    description:
      '**Note:**\nThis endpoint optionally supports 3DS. To use it [create](/docs/api/payment_intents/create-a-payment-intent)\na `payment_intent`\nand provide it via this endpoint.\n\nCreates a new subscription for an existing customer in Chargebee. Any available [credits and excess payments](/docs/api/customers/customer-object#balances) for the customer are automatically applied on the invoice.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
        invoice: v.optional(
          v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        ),
        unbilled_charges: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                UnbilledChargeSchema,
                v.description('Resource object representing unbilled_charge'),
              ),
            ),
            v.description('Resource object representing unbilled_charge\n'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdRelationships = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/relationships',
    tags: ['customers'],
    summary: 'Link a customer to an account hierarchy',
    description:
      'Creates a [hierarchical relationship](https://www.chargebee.com/docs/account-hierarchy.html) between two customers. The path parameter `customer_id` identifies the child in this relationship, and `parent_id` identifies the parent.  \n**Note**\n\nFor the `use_default_hierarchy_settings`, `parent_account_access`, and `child_account_access` parameters in this operation, the term "parent" usually refers to [`payment_owner_id`](/docs/api/customers/link-a-customer#payment_owner_id). If `payment_owner_id` is the same as `customer_id`, then "parent" refers to [`parent_id`](/docs/api/customers/link-a-customer#parent_id).  \n\n### Prerequisites \\& Constraints\n\n* `customer_id` and `parent_id` must belong to the same [business entity](/docs/api/advanced-features).\n* The [Account Hierarchy limits](https://www.chargebee.com/docs/billing/2.0/customers/account-hierarchy#limits) must not be exceeded due to this operation.  \n\n### Impacts\n\n**Customer**  \n* Sets the following attributes on the `customer` resource:\n  * [`relationship`](/docs/api/customers)\n  * [`use_default_hierarchy_settings`](/docs/api/customers)\n  * [`child_account_access`](/docs/api/customers)\n* [`parent_account_access`](/docs/api/customers)  \n**Invoices**  \n* For all invoices generated for `customer_id` after you link the customer, Chargebee sets `invoice.customer_id` to `invoice_owner_id`.  \n**Transactions**  \n* When Chargebee generates invoices for `customer_id`, if `auto_collection` is `on` for `invoice_owner_id`, Chargebee uses the `payment_source` of the `payment_owner_id` to pay the invoices and creates transactions for the payment under `payment_owner_id`.  \n**RevenueStory**  \n* The [Customer Insights](https://www.chargebee.com/docs/billing/2.0/reports-and-analytics/chargebee-analytics#customer-insights) report in RevenueStory shows parent-level views for customers with hierarchy relationships.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdDeleteRelationship = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/delete_relationship',
    tags: ['customers'],
    summary: 'Unlink a customer from its parent account',
    description:
      'When a customer belongs to an [account hierarchy](https://www.chargebee.com/docs/2.0/account-hierarchy.html)\n, this operation detaches the customer from its parent. The hierarchy, if any, beneath the customer remains unchanged.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdDeleteContact = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/delete_contact',
    tags: ['customers'],
    summary: 'Delete contacts for a customer',
    description:
      'Deletes a particular contact for a customer. You can delete a contact by giving the Contact ID as the input parameter.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdAssignPaymentRole = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/assign_payment_role',
    tags: ['customers'],
    summary: 'Assign payment role',
    description:
      "Assign or unassign the [primary](/docs/api/customers/customer-object#primary_payment_source_id) or [backup](/docs/api/customers/customer-object#backup_payment_source_id) payment role for a payment source.\n\n##### Set role when creating a payment source\n\nYou can also assign a payment source as primary when you create it using APIs such as:\n\n* [Create a payment source using payment intent](/docs/api/payment_sources/create-using-payment-intent)\n* [Create a payment source using temporary token](/docs/api/payment_sources/create-using-gateway-temporary-token)\n* [Create a payment source using permanent token](/docs/api/payment_sources/create-using-chargebee-token)\n\n##### Payment collection precedence\n\nChargebee uses the following precedence to determine which payment source to use when it collects payments for a [subscription](/docs/api/subscriptions/list-subscriptions):\n\n* The [payment source](/docs/api/subscriptions/subscription-object#payment_source_id) attached to the subscription, if available.\n* The primary payment source of the customer.\n* The backup payment source of the customer, if available.  \n\n### Prerequisites \\& Constraints\n\n* The payment source must belong to the customer and must not be [`deleted`](/docs/api/payment_sources/payment_source-object#deleted).\n* The payment source must not be the current primary payment source of the customer.\n* This operation doesn't validate the `status` of the payment source. Check the `status` of the payment source before you assign it to the primary or backup role.  \n\n### Impacts\n\n**#### Payment collection**  \nThe roles that you set using this API apply to all payments collected for the customer, except for subscriptions that have a payment source attached to them. Chargebee continues to collect such payments using the payment source attached to the subscription.  \n**#### Customer**  \n* When you assign a payment source as primary, Chargebee unassigns the existing primary payment source and doesn't affect the backup payment source.\n* When you assign a payment source as backup, Chargebee unassigns the existing backup payment source and doesn't affect the primary payment source.\n* You can set the role of a `backup` payment source to `primary` or `none`.\n* You cannot set the role of a `primary` payment source to either `backup` or `none`.  \n\n### Implementation Notes\n\nBefore you call this API, ensure the following:\n\n* The [`payment_source.customer_id`](/docs/api/payment_sources/payment_source-object#customer_id) matches the `id` of the customer.\n* The `payment_source_id` isn't the same as the [`customer.primary_payment_source_id`](/docs/api/customers/customer-object#primary_payment_source_id).\n* Since this API doesn't validate the [`status`](/docs/api/payment_sources/payment_source-object#status) of the payment source, check the `payment_source.status` to ensure it isn't `expired`, `invalid`, or `pending_verification`.\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersMove = os
  .route({
    method: 'POST',
    path: '/customers/move',
    tags: ['customers'],
    summary: 'Move a customer',
    description:
      "This API copies a customer object from one site to another. The destination site (the site to which the customer is copied) is specified by the path parameter `{site}`; whereas, the source site (the site from which the customer is copied) is specified by the query parameter `from_site`.  \n**Prerequisites**\n\n* This endpoint is disabled by default. For the operation to work, the endpoint must be enabled for both the source and destination sites. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to have it enabled.\n* The customer's `preferred_currency_code` must be enabled in the destination site.\n",
  })
  .output(
    v.pipe(
      v.object({
        resource_migration: v.pipe(
          ResourceMigrationSchema,
          v.description('Resource object representing resource_migration\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdUpdatePaymentMethod = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/update_payment_method',
    tags: ['customers'],
    summary: 'Update payment method for a customer',
    description:
      "[Payment Sources](/docs/api/payment_sources)\ncomes with additional options and improvements to the [Card APIs](/docs/api/cards)\n. For this operation, use the [Create using temporary token](/docs/api/payment_sources/create-using-gateway-temporary-token)\nAPI or [Create using permanent token](/docs/api/payment_sources/create-using-permanent-token)\nAPI under Payment Sources to update payment method for the customer.\n\nUpdates payment method details for a customer.  \n**Note:**\nIf you wish to pass the card number, CVV, or the single-use card tokens provided by gateways like Stripe, then use the [Update card for a customer](/docs/api/cards/update-card-for-a-customer)\nAPI under Cards resource. This API is not supported for Chargebee Test Gateway, it is provided to help you understand the billing workflow in Chargebee.\n\n**PayPal Express Checkout**\n\nYou can use this API if you are directly integrating PayPal Express Checkout in your website instead of using Chargebee's hosted pages. When your customer updates his payment method using PayPal Express Checkout, you will be provided with the *Billing Agreement ID* by PayPal. You can update the payment method for that customer in Chargebee by passing `type` as `paypal_express_checkout` and `reference_id` with the *Billing Agreement ID*.\n\n**Login and Pay with Amazon**\n\nYou can use this API if you are directly integrating *Login and Pay with Amazon* in your website instead of using Chargebee's hosted pages. When your customer updates Amazon as a payment method, you will be provided with the *Billing Agreement ID* by Amazon. You can update the payment method for that customer in Chargebee by passing `type` as `amazon_payments` and `reference_id` with the *Billing Agreement ID*.\n\n**Card Payments**\n\nWhen the card details of your customer are stored in the vault of gateways such as Stripe or Braintree, you can use this API to update the *reference id* provided by them in Chargebee. To use this API, pass\n\n* `type` as `card`.\n* `gateway` with the gateway associated with the card. If the gateway is not specified, the default gateway will be used.\n* `reference_id` with the identifier provided by the gateway/Spreedly to reference that specific card.\n\n**Reference id format for Card Payments**\n\nThe format of reference_id will differ based on where the card is stored.\n\n**Stripe:** In case of Stripe, the reference_id consists of combination of Stripe Customer ID and Stripe Card ID separated by forward slash (e.g. *cus_63MnDn0t6kfDW7/card_6WjCF20vT9WN1G*). If you are passing Stripe Customer ID alone, then Chargebee will store the card marked as active for that customer in Stripe.\n\n**Braintree:** In case of Braintree, the reference_id consists of combination of Braintree Customer ID and Braintree Payment Method Token separated by forward slash\n\n(e.g. *cus_63MnDn0t6kfDW7/card_6WjCF20vT9WN1G* ). If you are passing Braintree Customer ID alone, then Chargebee will store the card marked as default for that customer in Braintree.\n\n**Spreedly Card vault:** If the card details are stored in Spreedly vault, then you need to provide the Spreedly token as `reference_id`.\n\n**Direct Debit Payments**\n\nWhen the bank account details of your customer are stored in the gateway vault, you can use this API to update the reference id provided by them in Chargebee. To use this API, pass\n\n* `type` as `direct_debit`.\n* `gateway` with the gateway where the bank account details are stored (e.g. *authorize_net*). If the gateway is not specified, the gateway supporting the direct debit will be used.\n* `reference_id` with the identifier provided by the gateway to reference the customer's bank account details.\n* `tmp_token` with the single use token provided by the gateway ( Should be passed only if reference_id is not passed ).\n\n**Reference id format for Direct Debit Payments**\n\nThe format of reference_id will differ based on where the bank account is stored.\n\n**Stripe:** In case of Stripe, the reference_id consists of combination of Stripe Customer ID and Stripe Bank Account ID separated by forward slash\n\n(e.g. *cus_8suoHaLQH4G5AW/ba_18b8z2KmcbENlhgU03RznRYW*). If you are passing Stripe Customer ID alone, then Chargebee will store the first bank account details present in payment profile list of that customer in Stripe.\n\n**Authorize.Net:** The reference_id consists of combination of Authorize.Net's Customer Profile ID and Payment Profile ID separated by forward slash (e.g. *2384383/34834382*). If you are passing Authorize.Net's Customer Profile ID alone, then Chargebee will store the first bank account details present in payment profile list of that customer in Authorize.Net.\n\n**GoCardless:** The reference_id is the GoCardless Customer Mandate ID (e.g. *MD0077Z99TTQXK*).\n\n**Note:** While using this API to update payment method details, [Card Verification](https://www.chargebee.com/docs/cards.html#card-verification) will not happen even if it is enabled for that particular gateway.\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomers = os
  .route({
    method: 'GET',
    path: '/customers',
    tags: ['customers'],
    summary: 'List customers',
    description:
      'Retrieves a list of customers added to your Chargebee site. The list contains the necessary customer details such as First Name, Last Name and the Customer ID.\n',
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
      include_deleted: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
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
          v.metadata({ examples: ['9bsvnHgsvmsI'], deprecated: false }),
        ),
      ),
      first_name: v.optional(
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
              is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['John'], deprecated: false }),
        ),
      ),
      last_name: v.optional(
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
              is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['Clint'], deprecated: false }),
        ),
      ),
      email: v.optional(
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
              is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['john@test.com'], deprecated: false }),
        ),
      ),
      company: v.optional(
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
              is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['Globex Corp'], deprecated: false }),
        ),
      ),
      phone: v.optional(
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
              is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['(541) 754-3010'], deprecated: false }),
        ),
      ),
      auto_collection: v.optional(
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
                v.picklist(['on', 'off']),
                v.description(
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['on', 'off']),
                v.description(
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['on', 'off']),
                v.description(
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['on', 'off']),
                v.description(
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['on'], deprecated: false }),
        ),
      ),
      taxability: v.optional(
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
                v.picklist(['taxable', 'exempt', 'zero_rated']),
                v.description(
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['taxable', 'exempt', 'zero_rated']),
                v.description(
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['taxable', 'exempt', 'zero_rated']),
                v.description(
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['taxable', 'exempt', 'zero_rated']),
                v.description(
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['taxable'], deprecated: false }),
        ),
      ),
      created_at: v.optional(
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
          v.metadata({ examples: ['1435054328'], deprecated: false }),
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
          v.metadata({ examples: ['1243545465'], deprecated: false }),
        ),
      ),
      offline_payment_method: v.optional(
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
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]),
                v.description(
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist([
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]),
                v.description(
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist([
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]),
                v.description(
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist([
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]),
                v.description(
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['cash'], deprecated: false }),
        ),
      ),
      auto_close_invoices: v.optional(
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
              is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['true'], deprecated: false }),
        ),
      ),
      channel: v.optional(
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
                v.picklist(['web', 'app_store', 'play_store']),
                v.description(
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['web', 'app_store', 'play_store']),
                v.description(
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['web', 'app_store', 'play_store']),
                v.description(
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['web', 'app_store', 'play_store']),
                v.description(
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['APP STORE'], deprecated: false }),
        ),
      ),
      business_entity_id: v.optional(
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
            }),
          ),
          v.metadata({ examples: ['business_entity_id'], deprecated: false }),
        ),
      ),
      sort_by: v.optional(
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
            v.looseObject({
              asc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
              desc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      relationship: v.optional(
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
              parent_id: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    starts_with: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description('Immediate parent with whom we will link our new customer(child)\n'),
                v.metadata({ examples: ['future_billing'], deprecated: false }),
              ),
              payment_owner_id: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    starts_with: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description('Parent who is going to pay\n'),
                v.metadata({ examples: ['active1'], deprecated: false }),
              ),
              invoice_owner_id: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    starts_with: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description('Parent who is going to handle invoices\n'),
                v.metadata({ examples: ['future_billing'], deprecated: false }),
              ),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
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
                customer: v.pipe(
                  CustomerSchema,
                  v.description('Resource object representing customer'),
                ),
                card: v.optional(
                  v.pipe(CardSchema, v.description('Resource object representing card')),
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

export const postCustomers = os
  .route({
    method: 'POST',
    path: '/customers',
    tags: ['customers'],
    summary: 'Create a customer',
    description:
      "Creates a customer resource. Optionally, creates a payment source for the customer.  \n**Creating payment source**\n\nAlthough this operation supports creation of a customer with a [payment source](/docs/api/payment_sources), it is recommended to use one of the [Payment Source APIs](/docs/api/payment_sources) to capture payment source details instead of using this operation. This way, even if payment source creation fails due to errors at the payment gateway, the customer resource can still be created successfully.  \n\n### Impacts\n\n**#### Customer**  \n* If the multi-business entity feature is enabled, the customer is linked to the business entity specified; otherwise, the customer record is linked to the [default business entity](/docs/api/advanced-features) defined for the site.  \n**#### Invoices**  \n* Chargebee uses the `billing_address` object from the customer to set the values in the [`billing_address`](/docs/api/invoices/invoice-object#billing_address) of the invoices generated for the customer.\n* If the `billing_address` object does not include the `first_name`, `last_name`, or `company` fields, Chargebee automatically uses the values from [`customer.first_name`](/docs/api/customers/customer-object#first_name), [`customer.last_name`](/docs/api/customers/customer-object#last_name), and [`customer.company`](/docs/api/customers/customer-object#company) (if available) when generating invoices.  \n**#### Payment source**  \n* If `payment_intent` or `payment_method` parameter is passed, a `payment_source` resource of the appropriate type is created for the customer.\n* If `bank_account` parameter is passed, a `payment_source` resource of `type` `direct_debit` is created for the customer.\n* If `card` parameter is passed, a `payment_source` resource of `type` `card` is created for the customer.  \n**##### Integrations**  \n* If CRM systems are connected to Chargebee, a corresponding record is created in the connected CRM (such as Salesforce, and HubSpot).  \n\n### Use Cases\n\n#### Create payment source using `payment_intent`\n\nUse the `payment_intent` parameter to create a payment source for the customer. Using payment intents is the recommended way to create a payment source in Chargebee for both [Strong Customer Authentication](https://www.chargebee.com/docs/payments/2.0/others/psd2-sca) (SCA) (i.e. 3D-Secure) and non-SCA flows.\n\n1. Create a `payment_intent` resource by calling the [Create a payment intent API](/docs/api/payment_intents/create-a-payment-intent).\n2. Pass the `payment_intent` object to your frontend and use Chargebee.js to capture the payment source details from the customer. Use [Payment Components](https://www.chargebee.com/docs/payments/2.0/payment-components/overview) to show payment method UIs and collect payment method details from the customer.\n3. Listen to the [`payment_intent_updated`](/docs/api/events#payment_intent_updated) event. Once the `payment_intent.status` is `authorized`, pass the `payment_intent.id` using the `payment_intent[id]` parameter in this API call.  \n\n#### Create payment source using `payment_method`\n\nIf you prefer to use the payment gateway's SDKs to capture the payment method details, you can then use the `payment_method` parameter in this API to pass the payment method token and other details.\n\n1. Use the JavaScript library of your payment gateway to capture the payment method details. Examples include:\n\n* [Stripe.js](https://stripe.com/docs/js)\n* [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2)\n* [Accept.js](https://developer.authorize.net/api/reference/features/acceptjs.html) (if you use [Authorize.Net](https://developer.authorize.net/api/reference/features/acceptjs.html))\n* Adyen's [Client-Side Encryption](https://docs.adyen.com/online-payments/classic-integrations/api-integration-ecommerce/cse-integration-ecommerce) (if you use Adyen)\n\n1. Pass the payment method token using the `payment_method[reference_id]` or `payment_method[tmp_token]` parameter along with any additional parameters required by the payment gateway to create the payment source.  \n\n#### Create payment source using `bank_account`\n\nYou can pass raw bank account details via this API. Use the `bank_account` parameter to pass the bank account details.  \n\n#### Create payment source using `card`\n\nIf you are PCI compliant, you can pass raw card details via this API. Use the `card` parameter to pass the card details.  \n\n#### Related APIs\n\n[Update a customer](/docs/api/customers?prod_cat_ver=2#update_a_customer)[Update billing info for a customer](/docs/api/customers?prod_cat_ver=2#update_billing_info_for_a_customer)\n",
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdContacts = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}/contacts',
    tags: ['customers'],
    summary: 'List of contacts for a customer',
    description: 'This API retrieves all the contacts for a customer.\n',
  })
  .input(
    v.object({
      'customer-id': v.string(),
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
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                contact: v.pipe(
                  ContactSchema,
                  v.description('Resource object representing contact'),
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

export const postCustomersCustomerIdClearPersonalData = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/clear_personal_data',
    tags: ['customers'],
    summary: 'Clear personal data of a customer',
    description: 'Clear personal details of a customer using this API.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdRecordExcessPayment = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/record_excess_payment',
    tags: ['customers'],
    summary: 'Record an excess payment for a customer',
    description:
      "Records an offline payment for a customer and adds it to the customer's [excess payments balance](/docs/api/customers#balances).  \n\n### Impacts\n\n**Invoices**  \n* Chargebee automatically applies excess payments to future invoices, subject to [limits set at the site level](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#credits-flexibility) or overridden for subscriptions via [`subscription.billing_override`](/docs/api/subscriptions#billing_override).\n* Use the [Apply payments to an invoice API](/docs/api/invoices/apply-payments-for-an-invoice) to apply excess payments to an invoice on an ad-hoc basis.  \n\n#### Related APIs\n\n[Apply payments for an invoice](/docs/api/invoices?prod_cat_ver=2#apply_payments_for_an_invoice)\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        transaction: v.pipe(
          TransactionSchema,
          v.description('Resource object representing transaction\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdSendPaymentRequest = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/send_payment_request',
    tags: ['customers'],
    summary: 'Send Payment Request Email',
    description:
      "Sends a request payment email to the customer using the site's published **Collect Payment Email** Engage notification template.\n\nUse this operation to manually trigger a payment request email when you want the customer to pay outstanding invoices.  \n**Async-only**\nThis operation is [asynchronous only](/docs/api/async_response). You must send `Prefer: respond-async`, a unique `chargebee-request-id`, and a `chargebee-async-callback-url`. The HTTP response is `202 Accepted` with an empty body. When processing completes, Chargebee delivers the outcome to your [async callback URL](/docs/api/async_response) --- a successful `result` contains [`email_logs`](/docs/api/email_logs).  \n\n### Prerequisites \\& Constraints\n\n* Email Engage V2 must be enabled for the site.\n* The **Collect Payment Email** notification template must be published and enabled.\n* The from address configured for the notification template must be verified.\n* The customer must have a valid email address.\n* The customer must have at least one unpaid invoice.  \n\n#### Related APIs\n\n[List email logs for a customer](/docs/api/email_logs?prod_cat_ver=2#list_email_logs_for_a_customer)\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        email_logs: v.pipe(
          v.array(v.pipe(EmailLogSchema, v.description('Resource object representing email_log'))),
          v.description(
            'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdUpdateHierarchySettings = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/update_hierarchy_settings',
    tags: ['customers'],
    summary: 'Update account hierarchy access settings for a customer',
    description:
      'When the customer is part of an [account hierarchy](https://www.chargebee.com/docs/account-hierarchy.html), this operation updates the access privileges that both the customer and its parent have to the customer\'s data.  \n**Terminology**\nThe term "parent" usually refers to the customer with the ID [payment_owner_id](/docs/api/customers/customer-object#relationship_payment_owner_id). However, if the `payment_owner_id` is the same as the child\'s ID (given by the path parameter), the "parent" is identified by [parent_id](/docs/api/customers/customer-object#relationship_parent_id).  \n**Tip**\nYou cannot use this endpoint to change the `parent_id`, `invoice_owner_id` or `payment_owner_id` for the customer. To change them, [unlink the customer](/docs/api/customers/delink-a-customer) and then call [Link a customer](/docs/api/customers/link-a-customer) with the updated values.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdUpdateBillingInfo = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/update_billing_info',
    tags: ['customers'],
    summary: 'Update billing info for a customer',
    description:
      "Updates a customer's billing information, including billing address and tax-related details such as VAT number.  \n**Note**\n\nSee **Related APIs** for other customer attributes that can be updated.  \n\n### Prerequisites \\& Constraints\n\nIn some cases, passing the following parameters can cause the request to fail: `vat_number`, `business_customer_without_vat_number`, `tax_providers_fields`, and `registered_for_gst`. See **Implementation Notes** for more details.  \n\n### Impacts\n\n**Customer**  \nFor certain parameters, if you do not include a parameter in the request, Chargebee removes the corresponding attribute from the customer object. To retain an existing attribute, you must explicitly include its parameter in your request.\n\n##### Parameters that are affected by this behavior\n\n* `billing_address.first_name`\n* `billing_address.last_name`\n* `billing_address.phone`\n* `billing_address.email`\n* `billing_address.line1`\n* `billing_address.line2`\n* `billing_address.line3`\n* `billing_address.city`\n* `billing_address.state`\n* `billing_address.country`\n* `billing_address.zip`\n* `vat_number`\n* `vat_number_prefix`\n* `business_customer_without_vat_number`\n* `registered_for_gst`\n\n##### Example\n\nAssume the customer object has these attributes set:\n\n**Current attributes:**\n\n* `billing_address.first_name`\n* `billing_address.last_name`\n* `billing_address.phone`\n* `billing_address.email`\n* `vat_number`\n\nYou make an API call with only the following parameters:\n\n**Request parameters:**\n\n* `billing_address.first_name`\n* `billing_address.last_name`\n* `billing_address.phone`\n\n**Result:** The `billing_address.email` and `vat_number` attributes are removed from the customer object because they weren't included in the request. To preserve these attributes, include them in the request.  \n**Invoices**  \n* Chargebee uses the `billing_address` object from the customer to set the values in the [`billing_address`](/docs/api/invoices/invoice-object#billing_address) of the invoices generated for the customer.\n* If the `billing_address` object does not include the `first_name`, `last_name`, or `company` fields, Chargebee automatically uses the values from [`customer.first_name`](/docs/api/customers/customer-object#first_name), [`customer.last_name`](/docs/api/customers/customer-object#last_name), and [`customer.company`](/docs/api/customers/customer-object#company) (if available) when generating invoices.  \n\n### Implementation Notes\n\n* Ensure that `vat_number` and `business_customer_without_vat_number` = `true` are not passed together in the same request.\n* Ensure that `tax_providers_fields` is not passed if [Indian GST](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst) is not configured for your site.\n* Ensure that `registered_for_gst` = `true` is not passed if [Australian GST](https://www.chargebee.com/docs/australian-gst.html) is not configured for your site.  \n\n### Use Cases\n\nPrevent tax provider errors due to missing billing information  \nAfter integrating [tax providers](https://www.chargebee.com/docs/billing/2.0/integrations/tax-integration-index), you might encounter unintended tax calculation failures during renewals. The error message typically states:\n> Unable to calculate the tax rate as the shipping/billing address is either invalid or incomplete. Please verify and try again.\n\nThis error can occur even if the [`is_taxable`](/docs/api/item_prices/update-an-item-price#is_taxable) value of item prices is changed from `true` to `false` before subscription renewal and reactivation.\n\n##### Solution\n\nUse this operation to update the billing address attributes to ensure they are accurate and complete.  \n\n### Troubleshooting\n\nHere are some commonly encountered errors when using this API, along with their resolutions  \nError: `400`: \"Operation failed as the country entered in the billing address by the customer cannot be verified against IP address or card BIN number.\"  \nThis error occurs when location validation is enabled in the tax settings and there's a mismatch between the customer's billing country and their IP address or the card issuing country.\n\n##### Resolution\n\nChoose one of the following solutions:\n\n**Option A: Fix IP address mismatch**\n\nUse the [Update a card payment source API](/docs/api/payment_sources/update-a-card-payment-source) and include the correct IP address in the [request header](/docs/api/advanced-features).\n\n**Option B: Fix BIN mismatch**\n\nAsk the customer to update their payment method with one whose BIN matches their country. You can do this using the [Request Payment Method](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/manage-payment-sources) option or the [Self-Serve Portal](/docs/api/customers/update-billing-info-for-a-customer).\n\n**Option C: Disable location validation**\n\n1. In [Chargebee Billing](https://app.chargebee.com), navigate to **Settings \\> Configure Chargebee \\> Taxes**.\n2. Select the country.\n3. In the right pane, clear the **Enable location validation** checkbox.  \n\n#### Related APIs\n\n[Update a customer](/docs/api/customers?prod_cat_ver=2#update_a_customer)[Link a customer to an account](/docs/api/customers?prod_cat_ver=2#link_a_customer)[Unlink a customer from its parent account](/docs/api/customers?prod_cat_ver=2#delink_a_customer)\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdDelete = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/delete',
    tags: ['customers'],
    summary: 'Delete a customer',
    description:
      "Deletes a specified customer.\n\nThis operation schedules the customer resource for deletion, and it is **permanently** deleted after a few minutes.\n\nIf you wish to retain the customer data but stop further subscription renewals, consider [canceling](/docs/api/subscriptions/cancel-subscription-for-items) or [pausing](/docs/api/subscriptions/pause-a-subscription) the subscriptions instead.  \n\n### Prerequisites \\& Constraints\n\n* The customer must not be part of an [account hierarchy](/docs/api/hierarchies) (neither a parent nor a child).\n* The customer record must not have any linked [gift subscriptions](/docs/api/gifts) (neither gifter nor recipient).\n* None of the customer's [invoices](/docs/api/invoices) may be paid by a different customer.\n* None of the customer's [credit notes](/docs/api/credit_notes) may be allocated to an [invoice](/docs/api/invoices) that belongs to a different customer.  \n\n### Impacts\n\n**Subscriptions**  \n* All the subscriptions belonging to the customer are deleted.\n* See [Delete a subscription API](/docs/api/subscriptions/delete-a-subscription) for more details on the impacts of deleting a subscription.  \n**Invoices**  \n* All the invoices belonging to the customer are deleted.\n* See [Delete an invoice API](/docs/api/invoices/delete-an-invoice) for more details on the impacts of deleting an invoice.  \n**Credit notes**  \n* All the credit notes belonging to the customer are deleted.  \n**Payment sources**  \nThe [payment sources](/docs/api/payment_sources) linked to the customer are deleted and also removed from the [payment gateway](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings). To retain payment gateway records, pass `delete_payment_method` = `false`.  \n**Reports**  \n* The numbers in the following [reports](https://www.chargebee.com/docs/billing/2.0/reports-and-analytics/metric_description) are modified when a customer is deleted: Payments, New Revenue, Signups, Activations, Cancellations, and Refunds.  \n\n### Implementation Notes\n\nBefore deleting a customer, ensure the following:\n\n* Check and remove account hierarchy linkage:\n  1. Use the [Get hierarchy API](/docs/api/customers/get-hierarchy) to check if the customer is part of an account hierarchy.\n  2. If the customer is part of an account hierarchy, use the [Unlink a customer from its parent account API](/docs/api/customers/delink-a-customer) to remove the customer from the hierarchy.\n* Remove any payments by other customers:\n  1. Use the [List invoices API](/docs/api/invoices/list-invoices) to retrieve all the invoices for this customer.\n  2. For each invoice, look up all the linked payments (`invoice.linked_payments[]`).\n  3. For each linked payment, check if the payer (`transaction.customer_id`) is this customer.\n  4. If not, use the [Remove payment from an invoice API](/docs/api/invoices/remove-payment-from-an-invoice) to remove the payment from the invoice.\n* Remove credit note allocations to other customers:\n  1. Use the [List credit notes API](/docs/api/credit_notes/list-credit-notes) to retrieve all the credit notes for this customer.\n  2. For each credit note, look up all the invoice allocations (`credit_note.allocations.invoice_id`).\n  3. For all such invoices, check if the associated customer (`invoice.customer_id`) is this customer.\n  4. If not, use the [Remove credit note from an invoice API](/docs/api/invoices/remove-credit-note-from-an-invoice) to remove the allocation.\n* Remove credit note allocations from other customers:\n  1. Use the [List invoices API](/docs/api/invoices/list-invoices) to retrieve all the invoices for this customer.\n  2. For each invoice, look up all the applied credit notes (`credit_note.applied_credits.cn_id`).\n  3. For all such credit notes, check if the associated customer (`credit_note.customer_id`) is this customer.\n4. If not, use the [Remove credit note from an invoice API](/docs/api/invoices/remove-credit-note-from-an-invoice) to remove the credit note allocation.  \n\n#### Related APIs\n\n[Pause a subscription](/docs/api/subscriptions?prod_cat_ver=2#pause_a_subscription)[Cancel a subscription](/docs/api/subscriptions?prod_cat_ver=2#cancel_subscription_for_items)[Unlink a customer from its parent account](/docs/api/customers?prod_cat_ver=2#delink_a_customer)\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdHierarchy = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}/hierarchy',
    tags: ['customers'],
    summary: 'Get account hierarchy for a customer',
    description:
      'Retrieves the full or partial [account hierarchy](/docs/api/hierarchies)\nfor a customer.\n',
  })
  .input(
    v.object({
      'customer-id': v.string(),
      hierarchy_operation_type: v.pipe(
        v.picklist(['complete_hierarchy', 'subordinates', 'path_to_root']),
        v.metadata({ examples: [null], deprecated: false }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        hierarchies: v.pipe(
          v.array(v.pipe(HierarchySchema, v.description('Resource object representing hierarchy'))),
          v.description('Resource object representing hierarchy\n'),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerId = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}',
    tags: ['customers'],
    summary: 'Retrieve a customer',
    description:
      'Retrieves the details of the desired customer. You can use the unique identifier for a particular customer to retrieve the desired details.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerId = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}',
    tags: ['customers'],
    summary: 'Update a customer',
    description:
      'Updates the details of the specified [customer](/docs/api/customers).\n\nUse this API to modify customer information, including standard attributes and any configured [custom attributes](/docs/api/advanced-features).\n\n* To update the billing address or VAT number, use the [Update billing info for a customer](/docs/api/customers/update-billing-info-for-a-customer) API instead.\n* The Account Hierarchy (Parent-Child Relationship) cannot be updated using this API.\n  * To add a child to a Parent Account, use the [Link a customer to an account](/docs/api/customers/link-a-customer) API.\n* To remove a child from a Parent Account, use the [Unlink a customer from its parent account](/docs/api/customers/delink-a-customer) API.  \n\n### Impacts\n\n**Invoices**  \n* See [`auto_collection`](/docs/api/customers/update-a-customer#auto_collection) parameter to understand the impact on invoices.\n* See [`taxability`](/docs/api/customers/update-a-customer#taxability) parameter to understand how taxes on invoices are impacted.  \n**CRM integrations**  \nWhen you update customer details in Chargebee using this API, the corresponding records are synced with integrated CRM systems, such as [HubSpot](https://www.chargebee.com/docs/billing/2.0/integrations/hubspot) or [Salesforce](https://www.chargebee.com/docs/billing/2.0/integrations/chargebee-salesforce), depending on your integration configuration.  \n\n#### Related APIs\n\n[Update billing info for a customer](/docs/api/customers?prod_cat_ver=2#update_billing_info_for_a_customer)[Link a customer to an account](/docs/api/customers?prod_cat_ver=2#link_a_customer)[Unlink a customer from its parent account](/docs/api/customers?prod_cat_ver=2#delink_a_customer)\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdHierarchyDetail = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}/hierarchy_detail',
    tags: ['customers'],
    summary: 'Get paginated account hierarchy for a customer',
    description:
      'Retrieves the [account hierarchy tree](/docs/api/hierarchies)\nfor the customer.\n',
  })
  .input(
    v.object({
      'customer-id': v.string(),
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
      hierarchy_operation_type: v.pipe(
        v.picklist(['complete_hierarchy', 'subordinates', 'path_to_root']),
        v.metadata({ examples: [null], deprecated: false }),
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
                hierarchy: v.pipe(
                  HierarchySchema,
                  v.description('Resource object representing hierarchy'),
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

export const postCustomersCustomerIdChangeBillingDate = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/change_billing_date',
    tags: ['customers'],
    summary: 'Change billing date',
    description:
      "Applicable when *calendar billing* (with customer specific billing date support) is enabled. Changes the customer's *billing_date* and/or *billing_day_of_week*.  \nDuring this operation the upcoming renewal dates are **not** updated to align immediately with the new date. The alignment will happen during subsequent renewals.\nFor example, a customer's upcoming renewal is scheduled for *January 10th* , when the customer's billing date is changed to the *15th* , the next renewal date is still *January 10th* . The new billing date does not take effect until the subsequent renewal, which in this case is *February 15th* .\nIf you want to align with the new date immediately (in this example: you want the next renewal to be on *January 15th* and not *January 10th* ) you need to manually [change the subscription's term end](/docs/api/subscriptions/change-term-end).\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdAddContact = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/add_contact',
    tags: ['customers'],
    summary: 'Add contacts to a customer',
    description:
      "Add a [contact](/docs/api/contacts) to a [customer](/docs/api/customers) resource.  \n\n### Prerequisites \\& Constraints\n\n* The customer must have fewer than 10 contacts already added.  \n\n### Impacts\n\n**Email notifications**  \n* If you set `contact[send_billing_email]` to `true`, the contact receives [billing emails](https://www.chargebee.com/docs/billing/2.0/customers/customers#billing-emails).\n* If you set `contact[send_account_email]` to `true`, the contact receives [account emails](https://www.chargebee.com/docs/billing/2.0/customers/customers#account-emails).  \n\n### Implementation Notes\n\nCheck the customer's [`contacts[]`](/docs/api/customers/customer-object#contacts) array and ensure it contains fewer than 10 contacts before calling this API.\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersMerge = os
  .route({
    method: 'POST',
    path: '/customers/merge',
    tags: ['customers'],
    summary: 'Merge customers',
    description:
      "This API moves a customer's payment methods, subscriptions, invoices, credit notes, transactions, unbilled charges, and orders to another customer. Events and email logs will not be moved. The API execution is asynchronous.  \n**Note**\n\n* Moving virtual bank accounts from one customer to another is not supported in this API.\n* Merging customers from different [business entities](/docs/api/getting-started) is not permitted.\n",
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdCollectPayment = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/collect_payment',
    tags: ['customers'],
    summary: 'Collect payment for customer',
    description:
      "**Note:**\nThis operation optionally supports 3DS verification flow. To achieve the same, create the [Payment Intent](/docs/api/getting-started)\nand pass it as input parameter to this API.\n\nThis API can be used to collect the payments for customer's **payment_due** and **not_paid** invoices. You can either choose to collect the payment from an existing payment source or a new payment source. You can choose to either retain or discard the new payment source, which is being used for payment. If the amount collected exceeds the invoice amount, the surplus will be counted in as excess payments.\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        transaction: v.pipe(
          TransactionSchema,
          v.description('Resource object representing transaction\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdUpdateContact = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/update_contact',
    tags: ['customers'],
    summary: 'Update contacts for a customer',
    description:
      'Updates the details of a contact for a customer. You can give the field data to be updated as input parameters along with the Contact ID to update it.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdCopyCard = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/copy_card',
    tags: ['customers'],
    summary: 'Copy card',
    description:
      "#### deprecated\n\nThe [Payment Sources API](/docs/api/payment_sources)\n, with its additional options and improvements, obsoletes the Cards APIs. This request is obsoleted by the [Export payment source API](/docs/api/payment_sources/export-payment-source)\n.\n\nCopies the customer's card information to another payment gateway. This is useful if you want to port your customer's card details to another gateway.  \n**Limitation**\n\nThis request does not support copying of cards between Braintree and Stripe payment gateways. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support)\nto perform those actions.\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        third_party_payment_method: v.pipe(
          ThirdPartyPaymentMethodSchema,
          v.description('Resource object representing third_party_payment_method\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdSwitchGateway = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/switch_gateway',
    tags: ['customers'],
    summary: 'Switch gateway',
    description:
      "#### Deprecated\n\nThis request is obsoleted by the [Switch gateway account API](/docs/api/payment_sources/switch-gateway-account)\nfor Payment Sources.\n\nSwitches the gateway in which customer's card information is stored. This is applicable only if the payment method is `card`.  \n**Limitation**\n\nThis request does not support switching between Braintree and Stripe payment gateways. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support)\nto perform those actions.\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.pipe(CardSchema, v.description('Resource object representing card\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdDeleteCard = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/delete_card',
    tags: ['customers'],
    summary: 'Delete card for a customer',
    description:
      '#### deprecated\n\nThe [Payment Sources API](/docs/api/payment_sources)\n, with its additional options and improvements, obsoletes the Cards APIs. This request is obsoleted by the [Delete a payment source API](/docs/api/payment_sources/delete-a-payment-source)\n.\n\nDeletes the card for a customer. Upon successful deletion the `auto_collection` attribute for the customer is set to `off` and a `card_deleted` event is triggered. If there is no card found at the gateway for the customer, this API returns without errors.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdCreditCard = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/credit_card',
    tags: ['customers'],
    summary: 'Update card for a customer',
    description:
      "#### Deprecated\n\nThe [Payment Sources API](/docs/api/payment_sources)\n, with its additional options and improvements, obsoletes the [Cards APIs](/docs/api/cards)\n. This operation is obsoleted by the following:\n\n* [Create using temporary token](/docs/api/payment_sources/create-using-gateway-temporary-token)\n* [Create using permanent token](/docs/api/payment_sources/create-using-permanent-token)\n* [Create a card payment source](/docs/api/payment_sources/create-a-card-payment-source)\n\nAdds or replaces card details of a customer. Updating card details replaces the present payment method.\n\nPassing credit card details to this API involves PCI liability at your end as sensitive card info passes through your servers. If you wish to avoid that, you can use one of the following integration methodologies if applicable\n\n* If you are using Stripe gateway, you can use [Stripe.js](https://stripe.com/docs/stripe.js) with your card update form.\n* If you are using Braintree gateway, you can use [Braintree.js](https://www.braintreepayments.com/docs/javascript) with your card update form.\n* If you are using Authorize.Net gateway, you use [Accept.js](https://developer.authorize.net/api/reference/features/acceptjs.html) with your card update form.\n* In case you are using the Adyen gateway, you will have to use the Adyen's [Client Side Encryption](https://docs.adyen.com/online-payments/classic-integrations/api-integration-ecommerce/cse-integration-ecommerce) to encrypt sensitive cardholder data. Once the cardholder data is encrypted, pass the value in adyen.encrypted.data as temp token in this API.\n* You can also use our [Hosted Pages](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/hosted-capabilities) based integration. Use our [Hosted Page - Update Card](/docs/api/hosted_pages) API to generate a 'Update Card' Hosted Page link.\n\n**Legacy behavior:**\n\n* **For [sites](https://www.chargebee.com/docs/sites-intro.html) created before March 1st, 2014:** On making this request, the `billing_address` and `vat_number` of the customer are **deleted** and replaced by the values passed with this request. Ensure that you pass the [billing address parameters](/docs/api/v2/pcv-1/subscriptions/create-a-subscription#card_billing_addr1) and the `vat_number` parameters each time you make this request, to avoid losing the same information at the customer-level.\n* **For [sites](https://www.chargebee.com/docs/sites-intro.html) created on or after March 1st, 2014:** This request does not alter the `billing_address` and `vat_number` of the customer.\n",
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.pipe(CardSchema, v.description('Resource object representing card\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdEmailLogs = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}/email_logs',
    tags: ['customers'],
    summary: 'List email logs for a customer',
    description:
      'Retrieves the emails sent for a [customer](/docs/api/customers), newest first.\n\nUse this operation to inspect delivery status, recipient, and template for emails Chargebee sent to a customer, including those triggered by [send invoice email](/docs/api/invoices#send_invoice_email), [send credit note email](/docs/api/credit_notes#send_credit_note_email), and [send payment request email](/docs/api/customers#send_payment_request_email).  \n\n### Prerequisites \\& Constraints\n\n* Email Engage V2 must be enabled for the site.  \n\n### Implementation Notes\n\n* Results are sorted by `sent_on` descending, so the most recent emails appear first.\n* If you omit `sent_on`, the response includes emails from the last 24 hours.\n* Any `sent_on` filter must fall within the last 7 days.\n* `sent_on[between]` and combined `sent_on[after]` / `sent_on[before]` can span at most 24 hours.\n* `sent_on[after]` alone returns the following 24 hours from that timestamp.\n* `sent_on[before]` alone returns the preceding 24 hours from that timestamp.\n* Pass `business_entity_id` only when Multi Business Entity is enabled. Pass `brand_id` only when Multi Brand is enabled. Otherwise the API returns an `invalid_request` error.\n',
  })
  .input(
    v.object({
      'customer-id': v.string(),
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
      sent_on: v.optional(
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
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      business_entity_id: v.optional(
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
            }),
          ),
          v.metadata({ examples: ['business_entity_id'], deprecated: false }),
        ),
      ),
      brand_id: v.optional(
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
            }),
          ),
          v.metadata({ examples: ['brand_id'], deprecated: false }),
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
                email_log: v.pipe(
                  EmailLogSchema,
                  v.description('Resource object representing email_log'),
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

export const getCustomersCustomerIdUpcomingInvoicesEstimate = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}/upcoming_invoices_estimate',
    tags: ['customers'],
    summary: 'Upcoming invoices estimate',
    description:
      'Estimate of the upcoming scheduled invoices (subscription activations, renewals etc) of a customer. For now preview of the invoices generated on the immediate upcoming date is supported. Say a customer has couple of subscription renewals scheduled on *Jan,10th* and another subscription renewal scheduled on *Jan,15th* . This API gives the preview of all the invoices scheduled to be generated on *Jan,10th* (immediate upcoming date).\n\nIn the response:\n\n* **estimate.invoice_estimates\\[\\]** has details of the invoices scheduled to be generated.\n\n**Note:** If *consolidated invoicing* is enabled you may use this API to test whether upcoming renewals are consolidated.\n',
  })
  .input(
    v.object({
      'customer-id': v.string(),
      include_usage_charges: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdCreateSubscriptionForItemsEstimate = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/create_subscription_for_items_estimate',
    tags: ['customers'],
    summary: 'Estimate for creating a subscription',
    description:
      'Generates an estimate without creating a subscription. This endpoint can be called when you want to preview details of a new subscription before actually creating one.  \nThe following conditions must be met or **tax calculation** is ignored:\n\n* The `taxability` [attribute](/docs/api/customers/customer-object#taxability) for the customer is `true`.\n* `shipping_address` is passed when needed for tax calculation.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdCreateSubscriptionQuoteForItems = os
  .route({
    method: 'POST',
    path: '/customers/{customer-id}/create_subscription_quote_for_items',
    tags: ['customers'],
    summary: 'Create a quote for subscription creation',
    description: 'Create a quote for new subscription line items of a customer.\n',
  })
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdCustomerEntitlements = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}/customer_entitlements',
    tags: ['customers'],
    summary: 'List customer entitlements',
    description:
      '**Tip**\n\nTo retrieve subscription entitlements for a specific subscription, use the [List subscription entitlements API](/docs/api/subscription_entitlements/list-subscription-entitlements).\n\nReturns a list of `customer_entitlement` objects for the specified customer. The entitlements returned are for *active* subscriptions only. Specifically, these are subscriptions with a [status](/docs/api/subscriptions/subscription-object#status) of `active` or `non_renewing`.  \nPagination  \n[Pagination](/docs/api/list-ops#pagination) works differently for this endpoint than other List endpoints in the Billing API. In other list endpoints, the `limit` parameter sets the limit on the total number of objects returned in the response. However, in this endpoint, the `limit` parameter defines the number of features for which the `customer_entitlement` objects are returned. For example, if `limit` = n, then all `customer_entitlement` objects for up to n features are returned.\n\nLet\'s look at an example:\n\n#### Features {#pagination-content}\n\nConsider the following three features defined in Chargebee for a project management software:\n\n* User Licenses\n* Support Level\n* Xero Integration\n\nThe `feature` objects are listed below:\n\n##### Feature 1\n\n```js\n\n{\n    "feature": {\n        "id": "user-licenses",\n        "name": "User Licenses",\n        "description": "Maximum number of user licenses allowed.",\n        "status": "active",\n        "type": "quantity",\n        "unit": "licence",\n        "levels": [\n            {\n                "name": "3 licences",\n                "value": "3",\n                "is_unlimited": false,\n                "level": 1\n            },\n            {\n                "name": "10 licences",\n                "value": "10",\n                "is_unlimited": false,\n                "level": 2\n            },\n            {\n                "name": "25 licences",\n                "value": "25",\n                "is_unlimited": false,\n                "level": 3\n            },\n            {\n                "name": "Unlimited licence",\n                "value": "Unlimited",\n                "is_unlimited": true,\n                "level": 4\n            }\n        ],\n        "object": "feature"\n    }\n}\n\n```\n\n##### Feature 2\n\n```js\n\n{\n    "feature": {\n        "id": "support-level",\n        "name": "Support Level",\n        "description": "Level of support offered.",\n        "status": "active",\n        "type": "custom",\n        "levels": [\n            {\n                "name": "Email",\n                "value": "Email",\n                "is_unlimited": false,\n                "level": 1\n            },\n            {\n                "name": "Chat",\n                "value": "Chat",\n                "is_unlimited": false,\n                "level": 2\n            },\n            {\n                "name": "Calls",\n                "value": "Calls",\n                "is_unlimited": false,\n                "level": 3\n            }\n        ],\n        "object": "feature"\n    }\n}\n\n```\n\n##### Feature 3\n\n```js\n\n{\n    "feature": {\n        "id": "xero-integration",\n        "name": "Xero Integration",\n        "description": "Integrate your Chargebee site with Xero",\n        "status": "active",\n        "type": "switch",\n        "object": "feature"\n    }\n}\n\n```\n\n##### Subscriptions\n\nNow consider that a customer `c1` has two subscriptions: `s1` and `s2`.\n\n##### Subscription entitlements\n\nConsider the following subscription entitlements for `s1` and `s2`:  \n\n| Subscription id |    Feature Name    | Entitlement Value |\n|-----------------|--------------------|-------------------|\n| `s1`            | `User Licenses`    | `3`               |\n| `s1`            | `Support Level`    | `Email`           |\n| `s2`            | `User Licenses`    | `10`              |\n| `s2`            | `Support Level`    | `Chat`            |\n| `s2`            | `Xero Integration` | `true`            |\n\n##### API responses\n\nAPI calls to this endpoint work as follows:\n\n###### First call\n\nConsider the first call with `limit` set to `2`.\n\n```js\n\nGET /api/v2/customers/c1/customer_entitlements?limit=2\n\n```\n\n###### Response\n\n```js\n\n{\n    "list": [\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s1",\n                "feature_id": "user-licenses",\n                "value": "3",\n                "name": "3 licences",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        },\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s2",\n                "feature_id": "xero-integration",\n                "value": "true",\n                "name": "Available",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        },\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s2",\n                "feature_id": "user-licenses",\n                "value": "10",\n                "name": "10 licences",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        }\n    ],\n    "next_offset": "2"\n}\n\n```\n\nSince `limit` = `2`, the API returns the `customer_entitlement` for two features: **User Licenses** and **Xero Integration**. Three objects are returned, corresponding to rows 1, 3, and 5 in the table above.\n\n###### Second call\n\nWe now retrieve the next page of the list in the second call by setting `offset` to the value of `next_offset` obtained from the previous response.\n\n```js\n\n    GET /api/v2/customers/c1/customer_entitlements?limit=2&offset=2\n\n```\n\n###### Response\n\n```js\n\n{\n    "list": [\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s1",\n                "feature_id": "support-level",\n                "value": "Email",\n                "name": "Email",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        },\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s2",\n                "feature_id": "support-level",\n                "value": "Chat",\n                "name": "Chat",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        }\n    ]\n}\n\n```\n\nAlthough `limit` = `2`, the `customer_entitlement` objects for only one more feature, namely, Support Level are returned because the remaining were covered in the previous page. No more `customer_entitlement` objects remain for the customer, as indicated by the absence of the `next_offset` attribute in the response. The returned objects in this last call correspond to rows 2 and 4 in the table above.\n',
  })
  .input(
    v.object({
      'customer-id': v.string(),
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
      consolidate_entitlements: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null], deprecated: false }),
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
                customer_entitlement: v.pipe(
                  CustomerEntitlementSchema,
                  v.description('Resource object representing customer_entitlement'),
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

export const getCustomersCustomerIdPaymentVouchers = os
  .route({
    method: 'GET',
    path: '/customers/{customer-id}/payment_vouchers',
    tags: ['customers'],
    summary: 'List vouchers for a customer',
    description: 'Retrieves vouchers for a customer in reverse chronological order.\n',
  })
  .input(
    v.object({
      'customer-id': v.string(),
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
      status: v.optional(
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
                v.picklist(['active', 'consumed', 'expired', 'failure']),
                v.description(
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['active', 'consumed', 'expired', 'failure']),
                v.description(
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['active', 'consumed', 'expired', 'failure']),
                v.description(
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['active', 'consumed', 'expired', 'failure']),
                v.description(
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['active, consumed, expired'], deprecated: false }),
        ),
      ),
      sort_by: v.optional(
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
            v.looseObject({
              asc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
              desc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: [null] }),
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
                payment_voucher: v.pipe(
                  PaymentVoucherSchema,
                  v.description('Resource object representing payment_voucher'),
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
