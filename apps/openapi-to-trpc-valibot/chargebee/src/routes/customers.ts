import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const customersRouter = t.router({
  postCustomersCustomerIdImportForItems: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdSubscriptionForItems: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdRelationships: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDeleteRelationship: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDeleteContact: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAssignPaymentRole: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          payment_source: v.pipe(
            PaymentSourceSchema,
            v.description('Resource object representing payment_source\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersMove: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdatePaymentMethod: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomers: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        include_deleted: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        id: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['John'], deprecated: false }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['Clint'], deprecated: false }),
          ),
        ),
        email: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['john@test.com'], deprecated: false }),
          ),
        ),
        company: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['Globex Corp'], deprecated: false }),
          ),
        ),
        phone: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['(541) 754-3010'], deprecated: false }),
          ),
        ),
        auto_collection: v.optional(
          v.pipe(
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
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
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
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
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
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['business_entity_id'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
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
                  v.description(
                    'Immediate parent with whom we will link our new customer(child)\n',
                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdContacts: t.procedure
    .input(
      v.object({
        'customer-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdClearPersonalData: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdRecordExcessPayment: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          transaction: v.pipe(
            TransactionSchema,
            v.description('Resource object representing transaction\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdSendPaymentRequest: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          email_logs: v.pipe(
            v.array(
              v.pipe(EmailLogSchema, v.description('Resource object representing email_log')),
            ),
            v.description(
              'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdateHierarchySettings: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdateBillingInfo: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDelete: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdHierarchy: t.procedure
    .input(
      v.object({
        hierarchy_operation_type: v.pipe(
          v.picklist(['complete_hierarchy', 'subordinates', 'path_to_root']),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        'customer-id': v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          hierarchies: v.pipe(
            v.array(
              v.pipe(HierarchySchema, v.description('Resource object representing hierarchy')),
            ),
            v.description('Resource object representing hierarchy\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerId: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerId: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdHierarchyDetail: t.procedure
    .input(
      v.object({
        'customer-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdChangeBillingDate: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAddContact: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersMerge: t.procedure
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCollectPayment: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          transaction: v.pipe(
            TransactionSchema,
            v.description('Resource object representing transaction\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdateContact: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCopyCard: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdSwitchGateway: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.pipe(CardSchema, v.description('Resource object representing card\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDeleteCard: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCreditCard: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.pipe(CardSchema, v.description('Resource object representing card\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdEmailLogs: t.procedure
    .input(
      v.object({
        'customer-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        sent_on: v.optional(
          v.pipe(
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
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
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
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['business_entity_id'], deprecated: false }),
          ),
        ),
        brand_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdUpcomingInvoicesEstimate: t.procedure
    .input(
      v.object({
        include_usage_charges: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        'customer-id': v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCreateSubscriptionForItemsEstimate: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCreateSubscriptionQuoteForItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCustomerEntitlements: t.procedure
    .input(
      v.object({
        'customer-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        consolidate_entitlements: v.pipe(
          v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentVouchers: t.procedure
    .input(
      v.object({
        'customer-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        status: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
