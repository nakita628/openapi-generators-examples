import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        paymentPspReference: z.string(),
        adjustAuthType: z
          .enum(['cardholderInitiatedTransaction', 'merchantInitiatedTransaction'])
          .meta({
            description:
              'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
          })
          .exactOptional(),
        adjustAuthorisationData: z
          .string()
          .meta({
            description:
              'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
          })
          .exactOptional(),
        amount: AmountSchema.meta({
          description:
            'The updated amount. The `currency` must match the currency used in authorisation.',
        }),
        applicationInfo: ApplicationInfoSchema.meta({
          description:
            'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        }).exactOptional(),
        industryUsage: z
          .enum(['delayedCharge', 'installment', 'noShow'])
          .meta({
            description:
              'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
          })
          .exactOptional(),
        lineItems: z
          .array(LineItemSchema)
          .meta({
            description:
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
          })
          .exactOptional(),
        merchantAccount: z
          .string()
          .meta({ description: 'The merchant account that is used to process the payment.' }),
        mpiData: ThreeDSecureDataSchema.meta({
          description:
            'Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments.',
        }).exactOptional(),
        reference: z
          .string()
          .meta({
            description:
              'Your reference for the amount update request. Maximum length: 80 characters.',
          })
          .exactOptional(),
        splits: z
          .array(SplitSchema)
          .meta({
            description:
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
          })
          .exactOptional(),
      }),
    )
    .output(PaymentAmountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCancels: t.procedure
    .input(
      z.object({
        paymentPspReference: z.string(),
        applicationInfo: ApplicationInfoSchema.meta({
          description:
            'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        }).exactOptional(),
        merchantAccount: z
          .string()
          .meta({ description: 'The merchant account that is used to process the payment.' }),
        reference: z
          .string()
          .meta({
            description: 'Your reference for the cancel request. Maximum length: 80 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(PaymentCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCaptures: t.procedure
    .input(
      z.object({
        paymentPspReference: z.string(),
        amount: AmountSchema.meta({
          description:
            'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
        }),
        applicationInfo: ApplicationInfoSchema.meta({
          description:
            'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        }).exactOptional(),
        enhancedSchemeData: EnhancedSchemeDataSchema.meta({
          description:
            'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
        }).exactOptional(),
        lineItems: z
          .array(LineItemSchema)
          .meta({
            description:
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
          })
          .exactOptional(),
        merchantAccount: z
          .string()
          .meta({ description: 'The merchant account that is used to process the payment.' }),
        platformChargebackLogic: PlatformChargebackLogicSchema.meta({
          description:
            'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
        }).exactOptional(),
        reference: z
          .string()
          .meta({
            description: 'Your reference for the capture request. Maximum length: 80 characters.',
          })
          .exactOptional(),
        splits: z
          .array(SplitSchema)
          .meta({
            description:
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
          })
          .exactOptional(),
        subMerchants: z
          .array(SubMerchantInfoSchema)
          .meta({ description: 'A List of sub-merchants.' })
          .exactOptional(),
      }),
    )
    .output(PaymentCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceRefunds: t.procedure
    .input(
      z.object({
        paymentPspReference: z.string(),
        amount: AmountSchema.meta({
          description:
            'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
        }),
        applicationInfo: ApplicationInfoSchema.meta({
          description:
            'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        }).exactOptional(),
        capturePspReference: z
          .string()
          .meta({
            description:
              'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
          })
          .exactOptional(),
        enhancedSchemeData: EnhancedSchemeDataSchema.meta({
          description:
            'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
        }).exactOptional(),
        lineItems: z
          .array(LineItemSchema)
          .meta({
            description:
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
          })
          .exactOptional(),
        merchantAccount: z
          .string()
          .meta({ description: 'The merchant account that is used to process the payment.' }),
        merchantRefundReason: z
          .enum(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'])
          .nullable()
          .meta({
            description:
              'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
          })
          .exactOptional(),
        reference: z
          .string()
          .meta({
            description: 'Your reference for the refund request. Maximum length: 80 characters.',
          })
          .exactOptional(),
        splits: z
          .array(SplitSchema)
          .meta({
            description:
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
          })
          .exactOptional(),
        store: z
          .string()
          .meta({
            description:
              'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
          })
          .exactOptional(),
      }),
    )
    .output(PaymentRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceReversals: t.procedure
    .input(
      z.object({
        paymentPspReference: z.string(),
        applicationInfo: ApplicationInfoSchema.meta({
          description:
            'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        }).exactOptional(),
        merchantAccount: z
          .string()
          .meta({ description: 'The merchant account that is used to process the payment.' }),
        reference: z
          .string()
          .meta({
            description: 'Your reference for the reversal request. Maximum length: 80 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(PaymentReversalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
