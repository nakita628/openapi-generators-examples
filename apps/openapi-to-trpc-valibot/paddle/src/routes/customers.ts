import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(StatusQuerySchema), ['active']),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        customer_id: CustomerIdSchema,
      }),
    )
    .output(v.object({ data: v.array(AddressSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAddresses: t.procedure
    .input(
      v.object({
        customer_id: CustomerIdSchema,
        id: v.optional(v.pipe(AddressIdSchema, v.metadata({ readOnly: true }))),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Memorable description for this address.'),
            v.metadata({ examples: ['Paddle.com'] }),
          ),
        ),
        first_line: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('First line of this address.'),
            v.metadata({ examples: ['3811 Ditmars Blvd'] }),
          ),
        ),
        second_line: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Second line of this address.')),
        ),
        city: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('City of this address.'),
            v.metadata({ examples: ['Astoria'] }),
          ),
        ),
        postal_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('ZIP or postal code of this address. Required for some countries.'),
            v.metadata({ examples: ['11105-1803'] }),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('State, county, or region of this address.'),
            v.metadata({ examples: ['NY'] }),
          ),
        ),
        country_code: v.pipe(
          CountryCodeSchema,
          v.description('Supported two-letter ISO 3166-1 alpha-2 country code for this address.'),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        import_meta: v.optional(
          v.pipe(
            v.union([ImportMetaSchema, v.null()]),
            v.description(
              'Import information for this entity. `null` if this entity is not imported.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: AddressSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdAddressesAddressId: t.procedure
    .input(v.object({ address_id: v.string(), customer_id: CustomerIdSchema }))
    .output(v.object({ data: AddressSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdAddressesAddressId: t.procedure
    .input(
      v.object({
        address_id: v.string(),
        customer_id: CustomerIdSchema,
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Memorable description for this address.'),
            v.metadata({ examples: ['Paddle.com'] }),
          ),
        ),
        first_line: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('First line of this address.'),
            v.metadata({ examples: ['3811 Ditmars Blvd'] }),
          ),
        ),
        second_line: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Second line of this address.')),
        ),
        city: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('City of this address.'),
            v.metadata({ examples: ['Astoria'] }),
          ),
        ),
        postal_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('ZIP or postal code of this address. Required for some countries.'),
            v.metadata({ examples: ['11105-1803'] }),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('State, county, or region of this address.'),
            v.metadata({ examples: ['NY'] }),
          ),
        ),
        country_code: v.optional(
          v.pipe(
            CountryCodeSchema,
            v.description('Supported two-letter ISO 3166-1 alpha-2 country code for this address.'),
          ),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        status: v.optional(StatusSchema),
      }),
    )
    .output(v.object({ data: AddressSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinesses: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(StatusQuerySchema), ['active']),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        customer_id: CustomerIdSchema,
      }),
    )
    .output(v.object({ data: v.array(BusinessSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdBusinesses: t.procedure
    .input(
      v.object({
        customer_id: CustomerIdSchema,
        id: v.optional(v.pipe(BusinessIdSchema, v.metadata({ readOnly: true }))),
        name: v.pipe(NameSchema, v.description('Name of this business.')),
        company_number: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Company number for this business.'),
            v.metadata({ examples: ['123456789'] }),
          ),
        ),
        tax_identifier: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Tax or VAT Number for this business.'),
            v.metadata({ examples: ['AB0123456789'] }),
          ),
        ),
        contacts: v.optional(
          v.pipe(
            v.union([v.array(ContactsCreateSchema), v.null()]),
            v.description(
              'List of contacts related to this business, typically used for sending invoices.',
            ),
          ),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        import_meta: v.optional(
          v.pipe(
            v.union([ImportMetaSchema, v.null()]),
            v.description(
              'Import information for this entity. `null` if this entity is not imported.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: BusinessSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(v.object({ business_id: v.string(), customer_id: CustomerIdSchema }))
    .output(v.object({ data: BusinessSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(
      v.object({
        business_id: v.string(),
        customer_id: CustomerIdSchema,
        name: v.optional(v.pipe(NameSchema, v.description('Name of this business.'))),
        company_number: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Company number for this business.'),
            v.metadata({ examples: ['123456789'] }),
          ),
        ),
        tax_identifier: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Tax or VAT Number for this business.'),
            v.metadata({ examples: ['AB0123456789'] }),
          ),
        ),
        status: v.optional(StatusSchema),
        contacts: v.optional(
          v.pipe(
            v.union([v.array(ContactsCreateSchema), v.null()]),
            v.description(
              'List of contacts related to this business, typically used for sending invoices.',
            ),
          ),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
      }),
    )
    .output(v.object({ data: BusinessSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomers: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        email: v.optional(v.pipe(v.array(v.string()), v.maxLength(100))),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(StatusQuerySchema), ['active']),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    )
    .output(v.object({ data: v.array(CustomerSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(CustomerCreateSchema)
    .output(v.object({ data: CustomerSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerId: t.procedure
    .input(v.object({ customer_id: CustomerIdSchema }))
    .output(v.object({ data: CustomerIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerId: t.procedure
    .input(
      v.object({
        customer_id: CustomerIdSchema,
        name: v.optional(
          v.pipe(
            v.union([NameSchema, v.null()]),
            v.description(
              'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
            ),
          ),
        ),
        email: v.optional(v.pipe(EmailSchema, v.description('Email address for this customer.'))),
        marketing_consent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
          ),
        ),
        status: v.optional(StatusSchema),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        locale: v.pipe(
          v.optional(v.string(), 'en'),
          v.description('Valid IETF BCP 47 short form locale tag.'),
        ),
        import_meta: v.optional(
          v.pipe(
            v.union([ImportMetaSchema, v.null()]),
            v.description(
              'Import information for this entity. `null` if this entity is not imported.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: CustomerSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCreditBalances: t.procedure
    .input(
      v.object({ customer_id: CustomerIdSchema, currency_code: v.optional(v.array(v.string())) }),
    )
    .output(v.object({ data: v.array(CreditBalanceSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAuthToken: t.procedure
    .input(v.object({ customer_id: CustomerIdSchema }))
    .output(v.object({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdPortalSessions: t.procedure
    .input(
      v.object({
        customer_id: CustomerIdSchema,
        subscription_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(SubscriptionIdSchema),
              v.maxLength(25),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of subscriptions to create authenticated customer portal deep links for.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: CustomerPortalSessionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethods: t.procedure
    .input(
      v.object({
        customer_id: CustomerIdSchema,
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        address_id: v.optional(v.array(v.string())),
        order_by: v.optional(v.string(), 'id[DESC]'),
        supports_checkout: v.optional(v.boolean()),
      }),
    )
    .output(v.object({ data: v.array(CustomerPaymentMethodSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ customer_id: CustomerIdSchema, payment_method_id: v.string() }))
    .output(v.object({ data: CustomerPaymentMethodSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ customer_id: CustomerIdSchema, payment_method_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
