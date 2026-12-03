import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdSubscriptionForItems: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdRelationships: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDeleteRelationship: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDeleteContact: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAssignPaymentRole: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersMove: t.procedure
    .output(
      z
        .object({
          resource_migration: ResourceMigrationSchema.meta({
            description: 'Resource object representing resource_migration\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdatePaymentMethod: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomers: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        include_deleted: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['9bsvnHgsvmsI'], deprecated: false })
          .exactOptional(),
        first_name: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['John'], deprecated: false })
          .exactOptional(),
        last_name: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['Clint'], deprecated: false })
          .exactOptional(),
        email: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['john@test.com'], deprecated: false })
          .exactOptional(),
        company: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['Globex Corp'], deprecated: false })
          .exactOptional(),
        phone: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['(541) 754-3010'], deprecated: false })
          .exactOptional(),
        auto_collection: z
          .object({
            is: z
              .enum(['on', 'off'])
              .meta({
                description:
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['on', 'off'])
              .meta({
                description:
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['on', 'off'])
              .meta({
                description:
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['on', 'off'])
              .meta({
                description:
                  "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['on'], deprecated: false })
          .exactOptional(),
        taxability: z
          .object({
            is: z
              .enum(['taxable', 'exempt', 'zero_rated'])
              .meta({
                description:
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['taxable', 'exempt', 'zero_rated'])
              .meta({
                description:
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['taxable', 'exempt', 'zero_rated'])
              .meta({
                description:
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['taxable', 'exempt', 'zero_rated'])
              .meta({
                description:
                  "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['taxable'], deprecated: false })
          .exactOptional(),
        created_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1243545465'], deprecated: false })
          .exactOptional(),
        offline_payment_method: z
          .object({
            is: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['cash'], deprecated: false })
          .exactOptional(),
        auto_close_invoices: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['true'], deprecated: false })
          .exactOptional(),
        channel: z
          .object({
            is: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['APP STORE'], deprecated: false })
          .exactOptional(),
        business_entity_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['business_entity_id'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
        relationship: z
          .object({
            parent_id: z
              .object({
                is: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
                is_not: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
                starts_with: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
              })
              .meta({
                description: 'Immediate parent with whom we will link our new customer(child)\n',
                examples: ['future_billing'],
                deprecated: false,
              })
              .exactOptional(),
            payment_owner_id: z
              .object({
                is: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
                is_not: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
                starts_with: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
              })
              .meta({
                description: 'Parent who is going to pay\n',
                examples: ['active1'],
                deprecated: false,
              })
              .exactOptional(),
            invoice_owner_id: z
              .object({
                is: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
                is_not: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
                starts_with: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
              })
              .meta({
                description: 'Parent who is going to handle invoices\n',
                examples: ['future_billing'],
                deprecated: false,
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  customer: CustomerSchema.meta({
                    description: 'Resource object representing customer',
                  }),
                  card: CardSchema.meta({
                    description: 'Resource object representing card',
                  }).exactOptional(),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdContacts: t.procedure
    .input(
      z.object({
        'customer-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  contact: ContactSchema.meta({
                    description: 'Resource object representing contact',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdClearPersonalData: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdRecordExcessPayment: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          transaction: TransactionSchema.meta({
            description: 'Resource object representing transaction\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdSendPaymentRequest: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          email_logs: z
            .array(EmailLogSchema.meta({ description: 'Resource object representing email_log' }))
            .meta({
              description:
                'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdateHierarchySettings: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdateBillingInfo: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDelete: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdHierarchy: t.procedure
    .input(
      z.object({
        hierarchy_operation_type: z
          .enum(['complete_hierarchy', 'subordinates', 'path_to_root'])
          .meta({ examples: [null], deprecated: false }),
        'customer-id': z.string(),
      }),
    )
    .output(
      z
        .object({
          hierarchies: z
            .array(HierarchySchema.meta({ description: 'Resource object representing hierarchy' }))
            .meta({ description: 'Resource object representing hierarchy\n', examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerId: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerId: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdHierarchyDetail: t.procedure
    .input(
      z.object({
        'customer-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        hierarchy_operation_type: z
          .enum(['complete_hierarchy', 'subordinates', 'path_to_root'])
          .meta({ examples: [null], deprecated: false }),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  hierarchy: HierarchySchema.meta({
                    description: 'Resource object representing hierarchy',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdChangeBillingDate: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAddContact: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersMerge: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCollectPayment: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          transaction: TransactionSchema.meta({
            description: 'Resource object representing transaction\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdUpdateContact: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCopyCard: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          third_party_payment_method: ThirdPartyPaymentMethodSchema.meta({
            description: 'Resource object representing third_party_payment_method\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdSwitchGateway: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({ description: 'Resource object representing card\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdDeleteCard: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCreditCard: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({ description: 'Resource object representing card\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdEmailLogs: t.procedure
    .input(
      z.object({
        'customer-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        sent_on: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        business_entity_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['business_entity_id'], deprecated: false })
          .exactOptional(),
        brand_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['brand_id'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  email_log: EmailLogSchema.meta({
                    description: 'Resource object representing email_log',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdUpcomingInvoicesEstimate: t.procedure
    .input(
      z.object({
        include_usage_charges: z
          .boolean()
          .default(false)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        'customer-id': z.string(),
      }),
    )
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCreateSubscriptionForItemsEstimate: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdCreateSubscriptionQuoteForItems: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCustomerEntitlements: t.procedure
    .input(
      z.object({
        'customer-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        consolidate_entitlements: z
          .boolean()
          .default(false)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  customer_entitlement: CustomerEntitlementSchema.meta({
                    description: 'Resource object representing customer_entitlement',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentVouchers: t.procedure
    .input(
      z.object({
        'customer-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['active, consumed, expired'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  payment_voucher: PaymentVoucherSchema.meta({
                    description: 'Resource object representing payment_voucher',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
