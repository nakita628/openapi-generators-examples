import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountDetailsSchema,
  AccountIdSchema,
  AccountListSchema,
  AuthorisationConfirmationResponseSchema,
  AuthorisationConfirmationSchema,
  AuthorisationIdSchema,
  AuthorisationsSchema,
  BasketIdSchema,
  BulkPaymentInitiationJsonSchema,
  BulkPaymentInitiationWithStatusResponseSchema,
  ConfirmationOfFundsSchema,
  ConsentIdSchema,
  ConsentInformationResponse200JsonSchema,
  ConsentStatusResponse200Schema,
  ConsentsResponse201Schema,
  ConsentsSchema,
  FundsAvailableSchema,
  PaymentIdSchema,
  PaymentInitationRequestResponse201Schema,
  PaymentInitiationCancelResponse202Schema,
  PaymentInitiationJsonSchema,
  PaymentInitiationStatusResponse200JsonSchema,
  PaymentInitiationWithStatusResponseSchema,
  PeriodicPaymentInitiationJsonSchema,
  PeriodicPaymentInitiationWithStatusResponseSchema,
  ReadAccountBalanceResponse200Schema,
  ScaStatusResponseSchema,
  SelectPsuAuthenticationMethodResponseSchema,
  SelectPsuAuthenticationMethodSchema,
  SigningBasketResponse200Schema,
  SigningBasketResponse201Schema,
  SigningBasketSchema,
  SigningBasketStatusResponse200Schema,
  StartScaprocessResponseSchema,
  TransactionAuthorisationSchema,
  TransactionDetailsBodySchema,
  TransactionIdSchema,
  TransactionsResponse200JsonSchema,
  UpdatePsuAuthenticationResponseSchema,
  UpdatePsuAuthenticationSchema,
  UpdatePsuIdenticationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Accounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ withBalance: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(Schema.toStandardSchemaV1(AccountListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'account-id': AccountIdSchema,
          withBalance: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ account: AccountDetailsSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdBalances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema })))
    .output(Schema.toStandardSchemaV1(ReadAccountBalanceResponse200Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'account-id': AccountIdSchema,
          dateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          entryReferenceFrom: Schema.optionalKey(Schema.String),
          bookingStatus: Schema.Literals(['information', 'booked', 'pending', 'both']),
          deltaList: Schema.optionalKey(Schema.Boolean),
          withBalance: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsResponse200JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransactionsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transactionsDetails: TransactionDetailsBodySchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Consents: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentsSchema))
    .output(Schema.toStandardSchemaV1(ConsentsResponse201Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })))
    .output(Schema.toStandardSchemaV1(ConsentInformationResponse200JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentIdAuthorisations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })))
    .output(Schema.toStandardSchemaV1(AuthorisationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConsentsConsentIdAuthorisations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentId: ConsentIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartScaprocessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScaStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConsentsConsentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentId: ConsentIdSchema,
          authorisationId: AuthorisationIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
            AuthorisationConfirmationSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          UpdatePsuIdenticationResponseSchema,
          UpdatePsuAuthenticationResponseSchema,
          SelectPsuAuthenticationMethodResponseSchema,
          ScaStatusResponseSchema,
          AuthorisationConfirmationResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })))
    .output(Schema.toStandardSchemaV1(ConsentStatusResponse200Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FundsConfirmations: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmationOfFundsSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fundsAvailable: FundsAvailableSchema }).annotate({
          description:
            'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SigningBaskets: t.procedure
    .input(Schema.toStandardSchemaV1(SigningBasketSchema))
    .output(Schema.toStandardSchemaV1(SigningBasketResponse201Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })))
    .output(Schema.toStandardSchemaV1(SigningBasketResponse200Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SigningBasketsBasketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketIdAuthorisations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })))
    .output(Schema.toStandardSchemaV1(AuthorisationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SigningBasketsBasketIdAuthorisations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basketId: BasketIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartScaprocessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketIdAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScaStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SigningBasketsBasketIdAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basketId: BasketIdSchema,
          authorisationId: AuthorisationIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
            AuthorisationConfirmationSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          UpdatePsuIdenticationResponseSchema,
          UpdatePsuAuthenticationResponseSchema,
          SelectPsuAuthenticationMethodResponseSchema,
          ScaStatusResponseSchema,
          AuthorisationConfirmationResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })))
    .output(Schema.toStandardSchemaV1(SigningBasketStatusResponse200Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentServicePaymentProduct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          body: Schema.Union([
            PaymentInitiationJsonSchema,
            PeriodicPaymentInitiationJsonSchema,
            BulkPaymentInitiationJsonSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentInitationRequestResponse201Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          PaymentInitiationWithStatusResponseSchema,
          PeriodicPaymentInitiationWithStatusResponseSchema,
          BulkPaymentInitiationWithStatusResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentServicePaymentProductPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentInitiationCancelResponse202Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdAuthorisations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorisationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentServicePaymentProductPaymentIdAuthorisations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartScaprocessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
          authorisationId: AuthorisationIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScaStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
          authorisationId: AuthorisationIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
            AuthorisationConfirmationSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          UpdatePsuIdenticationResponseSchema,
          UpdatePsuAuthenticationResponseSchema,
          SelectPsuAuthenticationMethodResponseSchema,
          ScaStatusResponseSchema,
          AuthorisationConfirmationResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorisationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartScaprocessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
          authorisationId: AuthorisationIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScaStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
          authorisationId: AuthorisationIdSchema,
          body: Schema.Union([
            Schema.Unknown,
            UpdatePsuAuthenticationSchema,
            SelectPsuAuthenticationMethodSchema,
            TransactionAuthorisationSchema,
            AuthorisationConfirmationSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          UpdatePsuIdenticationResponseSchema,
          UpdatePsuAuthenticationResponseSchema,
          SelectPsuAuthenticationMethodResponseSchema,
          ScaStatusResponseSchema,
          AuthorisationConfirmationResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
            'domestic-swiss-credit-transfers-isr',
            'domestic-swiss-credit-transfers',
            'domestic-swiss-credit-transfers-qr',
            'domestic-swiss-foreign-credit-transfers',
            'swiss-sepa-credit-transfers',
            'swiss-cross-border-credit-transfers',
            'pain.001-sepa-credit-transfers',
            'pain.001-cross-border-credit-transfers',
            'pain.001-swiss-six-credit-transfers',
          ]),
          paymentId: PaymentIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentInitiationStatusResponse200JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
