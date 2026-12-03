import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessIdSchema,
  BusinessSchema,
  ContactsCreateSchema,
  CountryCodeSchema,
  CreditBalanceSchema,
  CustomDataSchema,
  CustomerAuthenticationTokenSchema,
  CustomerCreateSchema,
  CustomerIdSchema,
  CustomerIncludesSchema,
  CustomerPaymentMethodSchema,
  CustomerPortalSessionSchema,
  CustomerSchema,
  EmailSchema,
  ImportMetaSchema,
  MetaSchema,
  NameSchema,
  PaginatedMetaSchema,
  StatusQuerySchema,
  StatusSchema,
  SubscriptionIdSchema,
} from '../components'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomersCustomerIdAddresses: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(StatusQuerySchema).default(['active']).exactOptional(),
        search: z.string().max(100).exactOptional(),
        customer_id: CustomerIdSchema,
      }),
    )
    .output(z.object({ data: z.array(AddressSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAddresses: t.procedure
    .input(
      z.object({
        customer_id: CustomerIdSchema,
        id: AddressIdSchema.meta({ readOnly: true }).exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Memorable description for this address.',
            examples: ['Paddle.com'],
          })
          .exactOptional(),
        first_line: z
          .union([z.string(), z.null()])
          .meta({ description: 'First line of this address.', examples: ['3811 Ditmars Blvd'] })
          .exactOptional(),
        second_line: z
          .union([z.string(), z.null()])
          .meta({ description: 'Second line of this address.' })
          .exactOptional(),
        city: z
          .union([z.string(), z.null()])
          .meta({ description: 'City of this address.', examples: ['Astoria'] })
          .exactOptional(),
        postal_code: z
          .union([z.string(), z.null()])
          .meta({
            description: 'ZIP or postal code of this address. Required for some countries.',
            examples: ['11105-1803'],
          })
          .exactOptional(),
        region: z
          .union([z.string(), z.null()])
          .meta({ description: 'State, county, or region of this address.', examples: ['NY'] })
          .exactOptional(),
        country_code: CountryCodeSchema.meta({
          description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
        }),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        import_meta: z
          .union([ImportMetaSchema, z.null()])
          .meta({
            description:
              'Import information for this entity. `null` if this entity is not imported.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AddressSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdAddressesAddressId: t.procedure
    .input(z.object({ address_id: z.string(), customer_id: CustomerIdSchema }))
    .output(z.object({ data: AddressSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdAddressesAddressId: t.procedure
    .input(
      z.object({
        address_id: z.string(),
        customer_id: CustomerIdSchema,
        description: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Memorable description for this address.',
            examples: ['Paddle.com'],
          })
          .exactOptional(),
        first_line: z
          .union([z.string(), z.null()])
          .meta({ description: 'First line of this address.', examples: ['3811 Ditmars Blvd'] })
          .exactOptional(),
        second_line: z
          .union([z.string(), z.null()])
          .meta({ description: 'Second line of this address.' })
          .exactOptional(),
        city: z
          .union([z.string(), z.null()])
          .meta({ description: 'City of this address.', examples: ['Astoria'] })
          .exactOptional(),
        postal_code: z
          .union([z.string(), z.null()])
          .meta({
            description: 'ZIP or postal code of this address. Required for some countries.',
            examples: ['11105-1803'],
          })
          .exactOptional(),
        region: z
          .union([z.string(), z.null()])
          .meta({ description: 'State, county, or region of this address.', examples: ['NY'] })
          .exactOptional(),
        country_code: CountryCodeSchema.meta({
          description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
        }).exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: AddressSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinesses: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(StatusQuerySchema).default(['active']).exactOptional(),
        search: z.string().max(100).exactOptional(),
        customer_id: CustomerIdSchema,
      }),
    )
    .output(z.object({ data: z.array(BusinessSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdBusinesses: t.procedure
    .input(
      z.object({
        customer_id: CustomerIdSchema,
        id: BusinessIdSchema.meta({ readOnly: true }).exactOptional(),
        name: NameSchema.meta({ description: 'Name of this business.' }),
        company_number: z
          .union([z.string(), z.null()])
          .meta({ description: 'Company number for this business.', examples: ['123456789'] })
          .exactOptional(),
        tax_identifier: z
          .union([z.string(), z.null()])
          .meta({ description: 'Tax or VAT Number for this business.', examples: ['AB0123456789'] })
          .exactOptional(),
        contacts: z
          .union([z.array(ContactsCreateSchema), z.null()])
          .meta({
            description:
              'List of contacts related to this business, typically used for sending invoices.',
          })
          .exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        import_meta: z
          .union([ImportMetaSchema, z.null()])
          .meta({
            description:
              'Import information for this entity. `null` if this entity is not imported.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BusinessSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(z.object({ business_id: z.string(), customer_id: CustomerIdSchema }))
    .output(z.object({ data: BusinessSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(
      z.object({
        business_id: z.string(),
        customer_id: CustomerIdSchema,
        name: NameSchema.meta({ description: 'Name of this business.' }).exactOptional(),
        company_number: z
          .union([z.string(), z.null()])
          .meta({ description: 'Company number for this business.', examples: ['123456789'] })
          .exactOptional(),
        tax_identifier: z
          .union([z.string(), z.null()])
          .meta({ description: 'Tax or VAT Number for this business.', examples: ['AB0123456789'] })
          .exactOptional(),
        status: StatusSchema.exactOptional(),
        contacts: z
          .union([z.array(ContactsCreateSchema), z.null()])
          .meta({
            description:
              'List of contacts related to this business, typically used for sending invoices.',
          })
          .exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BusinessSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomers: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        email: z.array(z.string()).max(100).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(StatusQuerySchema).default(['active']).exactOptional(),
        search: z.string().max(100).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CustomerSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(CustomerCreateSchema)
    .output(z.object({ data: CustomerSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerId: t.procedure
    .input(z.object({ customer_id: CustomerIdSchema }))
    .output(z.object({ data: CustomerIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerId: t.procedure
    .input(
      z.object({
        customer_id: CustomerIdSchema,
        name: z
          .union([NameSchema, z.null()])
          .meta({
            description:
              'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
          })
          .exactOptional(),
        email: EmailSchema.meta({
          description: 'Email address for this customer.',
        }).exactOptional(),
        marketing_consent: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
          })
          .exactOptional(),
        status: StatusSchema.exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        locale: z
          .string()
          .default('en')
          .meta({ description: 'Valid IETF BCP 47 short form locale tag.' })
          .exactOptional(),
        import_meta: z
          .union([ImportMetaSchema, z.null()])
          .meta({
            description:
              'Import information for this entity. `null` if this entity is not imported.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CustomerSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCreditBalances: t.procedure
    .input(
      z.object({
        customer_id: CustomerIdSchema,
        currency_code: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CreditBalanceSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAuthToken: t.procedure
    .input(z.object({ customer_id: CustomerIdSchema }))
    .output(z.object({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdPortalSessions: t.procedure
    .input(
      z.object({
        customer_id: CustomerIdSchema,
        subscription_ids: z
          .array(SubscriptionIdSchema)
          .max(25)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'List of subscriptions to create authenticated customer portal deep links for.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CustomerPortalSessionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethods: t.procedure
    .input(
      z.object({
        customer_id: CustomerIdSchema,
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        address_id: z.array(z.string()).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        supports_checkout: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CustomerPaymentMethodSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(z.object({ customer_id: CustomerIdSchema, payment_method_id: z.string() }))
    .output(z.object({ data: CustomerPaymentMethodSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(z.object({ customer_id: CustomerIdSchema, payment_method_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
