import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressSchema,
  AttachmentSchema,
  CustomerSchema,
  CustomerTokenCreationResponseSchema,
  MerchantSessionSchema,
  MerchantUrlsSchema,
  OptionsSchema,
  OrderLineSchema,
  OrderSchema,
  PaymentMethodCategorySchema,
  SessionCreateSchema,
  SessionReadSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  deletePaymentsV1AuthorizationsAuthorizationToken: t.procedure
    .input(z.object({ authorizationToken: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1AuthorizationsAuthorizationTokenCustomerToken: t.procedure
    .input(
      z.object({
        authorizationToken: z.string(),
        billing_address: AddressSchema.exactOptional(),
        customer: CustomerSchema.exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Description of the purpose of the token.' }),
        intended_use: z
          .literal('SUBSCRIPTION')
          .meta({ description: 'Intended use for the token.' }),
        locale: z
          .string()
          .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
          .meta({ description: "RFC 1766 customer's locale.", examples: ['en-GB'] }),
        purchase_country: z
          .string()
          .regex(/^[A-Za-z]{2,2}$/)
          .meta({ description: 'ISO 3166 alpha-2 purchase country.', examples: ['GB'] }),
        purchase_currency: z
          .string()
          .regex(/^[A-Za-z]{3,3}$/)
          .meta({ description: 'ISO 4217 purchase currency.', examples: ['GBP'] }),
      }),
    )
    .output(CustomerTokenCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1AuthorizationsAuthorizationTokenOrder: t.procedure
    .input(
      z.object({
        authorizationToken: z.string(),
        authorization_token: z
          .string()
          .meta({ description: 'Authorization token.', readOnly: true })
          .exactOptional(),
        auto_capture: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow merchant to trigger auto capturing.' })
          .exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        custom_payment_method_ids: z
          .array(z.string())
          .meta({
            description:
              'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
          })
          .exactOptional(),
        customer: CustomerSchema.exactOptional(),
        locale: z
          .string()
          .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
          .meta({
            description:
              'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
            examples: ['en-GB'],
          })
          .exactOptional(),
        merchant_data: z
          .string()
          .min(0)
          .max(6000)
          .meta({
            description:
              'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
            examples: [
              '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
            ],
          })
          .exactOptional(),
        merchant_reference1: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description: "Used for storing merchant's internal order number or other reference.",
            examples: ['ON4711'],
          })
          .exactOptional(),
        merchant_reference2: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
            examples: ['hdt53h-zdgg6-hdaff2'],
          })
          .exactOptional(),
        merchant_urls: MerchantUrlsSchema.exactOptional(),
        order_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
            examples: [2500],
          }),
        order_lines: z
          .array(OrderLineSchema)
          .min(1)
          .max(1000)
          .meta({
            description:
              'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
          }),
        order_tax_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
            examples: [475],
          })
          .exactOptional(),
        payment_method_categories: z
          .array(PaymentMethodCategorySchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Available payment method categories', readOnly: true })
          .exactOptional(),
        purchase_country: z
          .string()
          .regex(/^[A-Za-z]{2,2}$/)
          .meta({
            description:
              'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
            examples: ['GB'],
          }),
        purchase_currency: z
          .string()
          .regex(/^[A-Za-z]{3,3}$/)
          .meta({
            description:
              'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
            examples: ['GBP'],
          }),
        shipping_address: AddressSchema.exactOptional(),
        status: z
          .enum(['complete', 'incomplete'])
          .meta({
            description:
              "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
            examples: ['complete'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1Sessions: t.procedure
    .input(SessionCreateSchema)
    .output(MerchantSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsV1SessionsSessionId: t.procedure
    .input(z.object({ session_id: z.string() }))
    .output(SessionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1SessionsSessionId: t.procedure
    .input(
      z.object({
        session_id: z.string(),
        acquiring_channel: z
          .enum(['ECOMMERCE', 'IN_STORE', 'TELESALES'])
          .meta({
            description:
              'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
            examples: ['ECOMMERCE'],
          })
          .exactOptional(),
        attachment: AttachmentSchema.exactOptional(),
        authorization_token: z
          .string()
          .meta({ description: 'Authorization token.', readOnly: true })
          .exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        client_token: z
          .string()
          .min(0)
          .max(4096)
          .meta({
            description: 'Token to be passed to the JS client',
            examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
            readOnly: true,
          })
          .exactOptional(),
        custom_payment_method_ids: z
          .array(z.string())
          .meta({
            description:
              'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
          })
          .exactOptional(),
        customer: CustomerSchema.exactOptional(),
        design: z
          .string()
          .meta({
            description:
              'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Session expiration date',
            examples: ['2038-01-19T03:14:07.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        intent: z
          .enum(['buy', 'tokenize', 'buy_and_tokenize'])
          .meta({
            description:
              'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
            examples: ['buy'],
          })
          .exactOptional(),
        locale: z
          .string()
          .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
          .meta({
            description:
              'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
            examples: ['en-GB'],
          })
          .exactOptional(),
        merchant_data: z
          .string()
          .min(0)
          .max(6000)
          .meta({
            description:
              'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
            examples: [
              '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
            ],
          })
          .exactOptional(),
        merchant_reference1: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description: "Used for storing merchant's internal order number or other reference.",
            examples: ['ON4711'],
          })
          .exactOptional(),
        merchant_reference2: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
            examples: ['hdt53h-zdgg6-hdaff2'],
          })
          .exactOptional(),
        merchant_urls: MerchantUrlsSchema.exactOptional(),
        options: OptionsSchema.exactOptional(),
        order_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
            examples: [2500],
          })
          .exactOptional(),
        order_lines: z
          .array(OrderLineSchema)
          .min(1)
          .max(1000)
          .meta({
            description:
              'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
          })
          .exactOptional(),
        order_tax_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
            examples: [475],
          })
          .exactOptional(),
        payment_method_categories: z
          .array(PaymentMethodCategorySchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Available payment method categories', readOnly: true })
          .exactOptional(),
        purchase_country: z
          .string()
          .regex(/^[A-Za-z]{2,2}$/)
          .meta({
            description:
              'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
            examples: ['GB'],
          })
          .exactOptional(),
        purchase_currency: z
          .string()
          .regex(/^[A-Za-z]{3,3}$/)
          .meta({
            description:
              'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
            examples: ['GBP'],
          })
          .exactOptional(),
        shipping_address: AddressSchema.exactOptional(),
        status: z
          .enum(['complete', 'incomplete'])
          .meta({
            description:
              "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
            examples: ['complete'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
