import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CategoryTypeSchema,
  DepositSchema,
  PaymentMethodSchema,
  PaymentPolicyRequestSchema,
  PaymentPolicyResponseSchema,
  PaymentPolicySchema,
  SetPaymentPolicyResponseSchema,
  TimeDurationSchema,
} from '../components'

const t = initTRPC.create()

export const paymentPolicyRouter = t.router({
  getPaymentPolicy: t.procedure
    .input(v.object({ marketplace_id: v.string() }))
    .output(PaymentPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentPolicy: t.procedure
    .input(v.pipe(PaymentPolicyRequestSchema, v.description('Payment policy request')))
    .output(SetPaymentPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentPolicyGetByPolicyName: t.procedure
    .input(v.object({ marketplace_id: v.string(), name: v.string() }))
    .output(PaymentPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentPolicyPaymentPolicyId: t.procedure
    .input(v.object({ payment_policy_id: v.string() }))
    .output(PaymentPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentPolicyPaymentPolicyId: t.procedure
    .input(
      v.object({
        payment_policy_id: v.string(),
        categoryTypes: v.optional(
          v.pipe(
            v.array(CategoryTypeSchema),
            v.description(
              'This container is used to specify whether the payment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings.',
            ),
          ),
        ),
        deposit: v.optional(
          v.pipe(
            DepositSchema,
            v.description(
              "This container is used if the seller wants to require an initial deposit on a motor vehicle listing. In this container, the seller sets the deposit amount and the due date for the deposit.<br /><br />Because eBay controls all electronic payment methods, sellers do not need to specify a payment method and the <b>deposit.paymentMethods</b> array is not needed.<p class=\"tablenote\"><b>Note: </b>The 'due date' specified in the <b>deposit</b> container will be overridden if the payment business policy requires immediate payment (in this case, for the deposit), and the buyer commits to purchase the motor vehicle through a fixed-price listing or through the 'Buy it Now' option of an auction listing.</p>",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A seller-defined description of the payment business policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
            ),
          ),
        ),
        fullPaymentDueIn: v.optional(
          v.pipe(
            TimeDurationSchema,
            v.description(
              'This container is used to specify the number of days that a buyer has to make their full payment to the seller and close the remaining balance on a motor vehicle transaction. This container must be specified for motor vehicles listings. <br/><br/>The period starts when the buyer commits to buy. The valid values, as specified with <b>TimeDuration</b>, are:<ul><li><code>3 DAYS</code></li><li><code>7 DAYS</code> (the default)</li><li><code>10 DAYS</code></li><li><code>14 DAYS</code></li></ul>In order for a buyer to make a full payment on a motor vehicle, at least one of the following <b>paymentMethods</b> values must be specified for the corresponding payment business policy: <ul> <li><code>CASH_ON_PICKUP</code></li> <li><code>CASHIER_CHECK</code></li> <li><code>MONEY_ORDER</code></li> <li><code>PERSONAL_CHECK</code></li></ul><b>Default:</b> <code>7 DAYS</code>',
            ),
          ),
        ),
        immediatePay: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "This field should be included and set to <code>true</code> if the seller wants to require immediate payment from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer is using the 'Buy it Now' option</li><li>A deposit for a motor vehicle listing</li></ul><br /><b>Default:</b> False",
            ),
          ),
        ),
        marketplaceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the eBay marketplace to which this payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A seller-defined name for this payment business policy. Names must be unique for policies assigned to the same marketplace.<br /><br /><b>Max length:</b> 64',
            ),
          ),
        ),
        paymentInstructions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p class="tablenote"><b>Note:</b> DO NOT USE THIS FIELD. Payment instructions are no longer supported by payment business policies.</p>A free-form string field that allows sellers to add detailed payment instructions to their listings.',
            ),
          ),
        ),
        paymentMethods: v.optional(
          v.pipe(
            v.array(PaymentMethodSchema),
            v.description(
              '<p class="tablenote"><b>Note:</b> This field applies only when the seller needs to specify one or more offline payment methods. eBay now manages the electronic payment options available to buyers to pay for the item.</p>This array is used to specify one or more offline payment methods that will be accepted for payment that occurs off of eBay\'s platform.',
            ),
          ),
        ),
      }),
    )
    .output(SetPaymentPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentPolicyPaymentPolicyId: t.procedure
    .input(v.object({ payment_policy_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
