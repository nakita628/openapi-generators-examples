import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.Array(StatusQuerySchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          customer_id: CustomerIdSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(AddressSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: CustomerIdSchema,
          id: Schema.optionalKey(AddressIdSchema.annotate({ readOnly: true })),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Memorable description for this address.',
              jsonSchemaExamples: ['Paddle.com'],
            }),
          ),
          first_line: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'First line of this address.',
              jsonSchemaExamples: ['3811 Ditmars Blvd'],
            }),
          ),
          second_line: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Second line of this address.',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'City of this address.',
              jsonSchemaExamples: ['Astoria'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'ZIP or postal code of this address. Required for some countries.',
              jsonSchemaExamples: ['11105-1803'],
            }),
          ),
          region: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'State, county, or region of this address.',
              jsonSchemaExamples: ['NY'],
            }),
          ),
          country_code: CountryCodeSchema.annotate({
            description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
          }),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          import_meta: Schema.optionalKey(
            Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
              description:
                'Import information for this entity. `null` if this entity is not imported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ address_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address_id: Schema.String,
          customer_id: CustomerIdSchema,
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Memorable description for this address.',
              jsonSchemaExamples: ['Paddle.com'],
            }),
          ),
          first_line: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'First line of this address.',
              jsonSchemaExamples: ['3811 Ditmars Blvd'],
            }),
          ),
          second_line: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Second line of this address.',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'City of this address.',
              jsonSchemaExamples: ['Astoria'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'ZIP or postal code of this address. Required for some countries.',
              jsonSchemaExamples: ['11105-1803'],
            }),
          ),
          region: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'State, county, or region of this address.',
              jsonSchemaExamples: ['NY'],
            }),
          ),
          country_code: Schema.optionalKey(
            CountryCodeSchema.annotate({
              description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
            }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          status: Schema.optionalKey(StatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinesses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.Array(StatusQuerySchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          customer_id: CustomerIdSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(BusinessSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdBusinesses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: CustomerIdSchema,
          id: Schema.optionalKey(BusinessIdSchema.annotate({ readOnly: true })),
          name: NameSchema.annotate({ description: 'Name of this business.' }),
          company_number: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Company number for this business.',
              jsonSchemaExamples: ['123456789'],
            }),
          ),
          tax_identifier: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Tax or VAT Number for this business.',
              jsonSchemaExamples: ['AB0123456789'],
            }),
          ),
          contacts: Schema.optionalKey(
            Schema.Union([Schema.Array(ContactsCreateSchema), Schema.Null]).annotate({
              description:
                'List of contacts related to this business, typically used for sending invoices.',
            }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          import_meta: Schema.optionalKey(
            Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
              description:
                'Import information for this entity. `null` if this entity is not imported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: BusinessSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: BusinessSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String,
          customer_id: CustomerIdSchema,
          name: Schema.optionalKey(NameSchema.annotate({ description: 'Name of this business.' })),
          company_number: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Company number for this business.',
              jsonSchemaExamples: ['123456789'],
            }),
          ),
          tax_identifier: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Tax or VAT Number for this business.',
              jsonSchemaExamples: ['AB0123456789'],
            }),
          ),
          status: Schema.optionalKey(StatusSchema),
          contacts: Schema.optionalKey(
            Schema.Union([Schema.Array(ContactsCreateSchema), Schema.Null]).annotate({
              description:
                'List of contacts related to this business, typically used for sending invoices.',
            }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: BusinessSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          email: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.Array(StatusQuerySchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(CustomerSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: CustomerSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: CustomerIncludesSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: CustomerIdSchema,
          name: Schema.optionalKey(
            Schema.Union([NameSchema, Schema.Null]).annotate({
              description:
                'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
            }),
          ),
          email: Schema.optionalKey(
            EmailSchema.annotate({ description: 'Email address for this customer.' }),
          ),
          marketing_consent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
          }),
          status: Schema.optionalKey(StatusSchema),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
            description: 'Valid IETF BCP 47 short form locale tag.',
          }),
          import_meta: Schema.optionalKey(
            Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
              description:
                'Import information for this entity. `null` if this entity is not imported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: CustomerSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCreditBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: CustomerIdSchema,
          currency_code: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(CreditBalanceSchema), meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAuthToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdPortalSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: CustomerIdSchema,
          subscription_ids: Schema.optionalKey(
            Schema.Array(SubscriptionIdSchema)
              .check(Schema.isMaxLength(25), Schema.isUnique())
              .annotate({
                description:
                  'List of subscriptions to create authenticated customer portal deep links for.',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CustomerPortalSessionSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: CustomerIdSchema,
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          address_id: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          supports_checkout: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(CustomerPaymentMethodSchema),
          meta: PaginatedMetaSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CustomerPaymentMethodSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
