import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AmountSchema,
  ApplicationInfoSchema,
  EnhancedSchemeDataSchema,
  LineItemSchema,
  PaymentAmountUpdateResponseSchema,
  PaymentCancelResponseSchema,
  PaymentCaptureResponseSchema,
  PaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
  PaymentRefundResponseSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PaymentReversalResponseSchema,
  PlatformChargebackLogicSchema,
  SplitSchema,
  SubMerchantInfoSchema,
  ThreeDSecureDataSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPayments: t.procedure
    .input(PaymentRequestSchema)
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsDetails: t.procedure
    .input(PaymentDetailsRequestSchema)
    .output(PaymentDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceAmountUpdates: t.procedure
    .input(
      v.object({
        paymentPspReference: v.string(),
        adjustAuthType: v.optional(
          v.pipe(
            v.picklist(['cardholderInitiatedTransaction', 'merchantInitiatedTransaction']),
            v.description(
              'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
            ),
          ),
        ),
        adjustAuthorisationData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
            ),
          ),
        ),
        amount: v.pipe(
          AmountSchema,
          v.description(
            'The updated amount. The `currency` must match the currency used in authorisation.',
          ),
        ),
        applicationInfo: v.optional(
          v.pipe(
            ApplicationInfoSchema,
            v.description(
              'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            ),
          ),
        ),
        industryUsage: v.optional(
          v.pipe(
            v.picklist(['delayedCharge', 'installment', 'noShow']),
            v.description(
              'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
            ),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(LineItemSchema),
            v.description(
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        mpiData: v.optional(
          v.pipe(
            ThreeDSecureDataSchema,
            v.description(
              'Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments.',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference for the amount update request. Maximum length: 80 characters.',
            ),
          ),
        ),
        splits: v.optional(
          v.pipe(
            v.array(SplitSchema),
            v.description(
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
            ),
          ),
        ),
      }),
    )
    .output(PaymentAmountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCancels: t.procedure
    .input(
      v.object({
        paymentPspReference: v.string(),
        applicationInfo: v.optional(
          v.pipe(
            ApplicationInfoSchema,
            v.description(
              'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Your reference for the cancel request. Maximum length: 80 characters.'),
          ),
        ),
      }),
    )
    .output(PaymentCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCaptures: t.procedure
    .input(
      v.object({
        paymentPspReference: v.string(),
        amount: v.pipe(
          AmountSchema,
          v.description(
            'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
          ),
        ),
        applicationInfo: v.optional(
          v.pipe(
            ApplicationInfoSchema,
            v.description(
              'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            ),
          ),
        ),
        enhancedSchemeData: v.optional(
          v.pipe(
            EnhancedSchemeDataSchema,
            v.description(
              'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
            ),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(LineItemSchema),
            v.description(
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        platformChargebackLogic: v.optional(
          v.pipe(
            PlatformChargebackLogicSchema,
            v.description(
              'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Your reference for the capture request. Maximum length: 80 characters.'),
          ),
        ),
        splits: v.optional(
          v.pipe(
            v.array(SplitSchema),
            v.description(
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
            ),
          ),
        ),
        subMerchants: v.optional(
          v.pipe(v.array(SubMerchantInfoSchema), v.description('A List of sub-merchants.')),
        ),
      }),
    )
    .output(PaymentCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceRefunds: t.procedure
    .input(
      v.object({
        paymentPspReference: v.string(),
        amount: v.pipe(
          AmountSchema,
          v.description(
            'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
          ),
        ),
        applicationInfo: v.optional(
          v.pipe(
            ApplicationInfoSchema,
            v.description(
              'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            ),
          ),
        ),
        capturePspReference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
            ),
          ),
        ),
        enhancedSchemeData: v.optional(
          v.pipe(
            EnhancedSchemeDataSchema,
            v.description(
              'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
            ),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(LineItemSchema),
            v.description(
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        merchantRefundReason: v.optional(
          v.pipe(
            v.nullable(v.picklist(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'])),
            v.description(
              'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Your reference for the refund request. Maximum length: 80 characters.'),
          ),
        ),
        splits: v.optional(
          v.pipe(
            v.array(SplitSchema),
            v.description(
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
            ),
          ),
        ),
        store: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
            ),
          ),
        ),
      }),
    )
    .output(PaymentRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceReversals: t.procedure
    .input(
      v.object({
        paymentPspReference: v.string(),
        applicationInfo: v.optional(
          v.pipe(
            ApplicationInfoSchema,
            v.description(
              'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference for the reversal request. Maximum length: 80 characters.',
            ),
          ),
        ),
      }),
    )
    .output(PaymentReversalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
