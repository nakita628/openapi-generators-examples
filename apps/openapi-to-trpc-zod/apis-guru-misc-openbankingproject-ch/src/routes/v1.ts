import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ withBalance: z.boolean().exactOptional() }))
    .output(AccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountId: t.procedure
    .input(z.object({ 'account-id': AccountIdSchema, withBalance: z.boolean().exactOptional() }))
    .output(z.object({ account: AccountDetailsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdBalances: t.procedure
    .input(z.object({ 'account-id': AccountIdSchema }))
    .output(ReadAccountBalanceResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransactions: t.procedure
    .input(
      z.object({
        'account-id': AccountIdSchema,
        dateFrom: z.iso.date().exactOptional(),
        dateTo: z.iso.date().exactOptional(),
        entryReferenceFrom: z.string().exactOptional(),
        bookingStatus: z.enum(['information', 'booked', 'pending', 'both']),
        deltaList: z.boolean().exactOptional(),
        withBalance: z.boolean().exactOptional(),
      }),
    )
    .output(TransactionsResponse200JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransactionsTransactionId: t.procedure
    .input(z.object({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }))
    .output(z.object({ transactionsDetails: TransactionDetailsBodySchema }))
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
    .input(z.object({ consentId: ConsentIdSchema }))
    .output(ConsentInformationResponse200JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConsentsConsentId: t.procedure
    .input(z.object({ consentId: ConsentIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConsentsConsentIdAuthorisations: t.procedure
    .input(z.object({ consentId: ConsentIdSchema }))
    .output(AuthorisationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConsentsConsentIdAuthorisations: t.procedure
    .input(
      z.object({
        consentId: ConsentIdSchema,
        body: z.xor([
          z.any(),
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
    .input(z.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }))
    .output(ScaStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConsentsConsentIdAuthorisationsAuthorisationId: t.procedure
    .input(
      z.object({
        consentId: ConsentIdSchema,
        authorisationId: AuthorisationIdSchema,
        body: z.xor([
          z.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      z.xor([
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
    .input(z.object({ consentId: ConsentIdSchema }))
    .output(ConsentStatusResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FundsConfirmations: t.procedure
    .input(ConfirmationOfFundsSchema)
    .output(
      z
        .object({ fundsAvailable: FundsAvailableSchema })
        .meta({
          description:
            'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
        }),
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
    .input(z.object({ basketId: BasketIdSchema }))
    .output(SigningBasketResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SigningBasketsBasketId: t.procedure
    .input(z.object({ basketId: BasketIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigningBasketsBasketIdAuthorisations: t.procedure
    .input(z.object({ basketId: BasketIdSchema }))
    .output(AuthorisationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SigningBasketsBasketIdAuthorisations: t.procedure
    .input(
      z.object({
        basketId: BasketIdSchema,
        body: z.xor([
          z.any(),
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
    .input(z.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }))
    .output(ScaStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SigningBasketsBasketIdAuthorisationsAuthorisationId: t.procedure
    .input(
      z.object({
        basketId: BasketIdSchema,
        authorisationId: AuthorisationIdSchema,
        body: z.xor([
          z.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      z.xor([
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
    .input(z.object({ basketId: BasketIdSchema }))
    .output(SigningBasketStatusResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentServicePaymentProduct: t.procedure
    .input(
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
        body: z.xor([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
      z.xor([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
        body: z.xor([
          z.any(),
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
        body: z.xor([
          z.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      z.xor([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
        body: z.xor([
          z.any(),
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
        body: z.xor([
          z.any(),
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      }),
    )
    .output(
      z.xor([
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
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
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
