import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ withBalance: v.boolean() })))
    .output(AccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountId: t.procedure
    .input(v.object({ 'account-id': AccountIdSchema, withBalance: v.optional(v.boolean()) }))
    .output(v.object({ account: AccountDetailsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdBalances: t.procedure
    .input(v.object({ 'account-id': AccountIdSchema }))
    .output(ReadAccountBalanceResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransactions: t.procedure
    .input(
      v.object({
        'account-id': AccountIdSchema,
        dateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        entryReferenceFrom: v.optional(v.string()),
        bookingStatus: v.picklist(['information', 'booked', 'pending', 'both']),
        deltaList: v.optional(v.boolean()),
        withBalance: v.optional(v.boolean()),
      }),
    )
    .output(TransactionsResponse200JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransactionsTransactionId: t.procedure
    .input(v.object({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }))
    .output(v.object({ transactionsDetails: TransactionDetailsBodySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Consents: t.procedure
    .input(ConsentsSchema)
    .output(ConsentsResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentId: t.procedure
    .input(v.object({ consentId: ConsentIdSchema }))
    .output(ConsentInformationResponse200JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConsentsConsentId: t.procedure
    .input(v.object({ consentId: ConsentIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentIdAuthorisations: t.procedure
    .input(v.object({ consentId: ConsentIdSchema }))
    .output(AuthorisationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConsentsConsentIdAuthorisations: t.procedure
    .input(
      v.object({
        consentId: ConsentIdSchema,
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      }),
    )
    .output(StartScaprocessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentIdAuthorisationsAuthorisationId: t.procedure
    .input(v.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }))
    .output(ScaStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConsentsConsentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      v.object({
        consentId: ConsentIdSchema,
        authorisationId: AuthorisationIdSchema,
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      v.union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentIdStatus: t.procedure
    .input(v.object({ consentId: ConsentIdSchema }))
    .output(ConsentStatusResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FundsConfirmations: t.procedure
    .input(ConfirmationOfFundsSchema)
    .output(
      v.pipe(
        v.object({ fundsAvailable: FundsAvailableSchema }),
        v.description(
          'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SigningBaskets: t.procedure
    .input(SigningBasketSchema)
    .output(SigningBasketResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketId: t.procedure
    .input(v.object({ basketId: BasketIdSchema }))
    .output(SigningBasketResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SigningBasketsBasketId: t.procedure
    .input(v.object({ basketId: BasketIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketIdAuthorisations: t.procedure
    .input(v.object({ basketId: BasketIdSchema }))
    .output(AuthorisationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SigningBasketsBasketIdAuthorisations: t.procedure
    .input(
      v.object({
        basketId: BasketIdSchema,
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      }),
    )
    .output(StartScaprocessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketIdAuthorisationsAuthorisationId: t.procedure
    .input(v.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }))
    .output(ScaStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SigningBasketsBasketIdAuthorisationsAuthorisationId: t.procedure
    .input(
      v.object({
        basketId: BasketIdSchema,
        authorisationId: AuthorisationIdSchema,
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      v.union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketIdStatus: t.procedure
    .input(v.object({ basketId: BasketIdSchema }))
    .output(SigningBasketStatusResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentServicePaymentProduct: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
        body: v.union([
          PaymentInitiationJsonSchema,
          PeriodicPaymentInitiationJsonSchema,
          BulkPaymentInitiationJsonSchema,
        ]),
      }),
    )
    .output(PaymentInitationRequestResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentId: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
    )
    .output(
      v.union([
        PaymentInitiationWithStatusResponseSchema,
        PeriodicPaymentInitiationWithStatusResponseSchema,
        BulkPaymentInitiationWithStatusResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentServicePaymentProductPaymentId: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
    )
    .output(PaymentInitiationCancelResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdAuthorisations: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
    )
    .output(AuthorisationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentServicePaymentProductPaymentIdAuthorisations: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      }),
    )
    .output(StartScaprocessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
    )
    .output(ScaStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      v.union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
    )
    .output(AuthorisationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      }),
    )
    .output(StartScaprocessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
    )
    .output(ScaStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
        body: v.union([
          v.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      v.union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentServicePaymentProductPaymentIdStatus: t.procedure
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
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
    )
    .output(PaymentInitiationStatusResponse200JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
