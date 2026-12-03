import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  Authorization2Schema,
  Capture2Schema,
  CaptureRequestSchema,
  FindEligibleMethodsRequestSchema,
  FindEligibleMethodsResponseSchema,
  MoneySchema,
  PaymentInstruction2Schema,
  RefundSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2PaymentsAuthorizationsAuthorizationId: t.procedure
    .input(
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    )
    .output(Authorization2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdCapture: t.procedure
    .input(
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        body: CaptureRequestSchema,
      }),
    )
    .output(Capture2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdReauthorize: t.procedure
    .input(
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        amount: v.optional(
          v.intersect([
            MoneySchema,
            v.pipe(v.any(), v.description('The amount to reauthorize for an authorized payment.')),
          ]),
        ),
      }),
    )
    .output(Authorization2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdVoid: t.procedure
    .input(
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    )
    .output(Authorization2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsCapturesCaptureId: t.procedure
    .input(
      v.object({
        capture_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    )
    .output(Capture2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsCapturesCaptureIdRefund: t.procedure
    .input(
      v.object({
        capture_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        amount: v.optional(
          v.intersect([
            MoneySchema,
            v.pipe(
              v.any(),
              v.description(
                'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
              ),
            ),
          ]),
        ),
        custom_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
            v.description(
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
            ),
          ),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
            v.description(
              'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
            ),
          ),
        ),
        note_to_payer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
            ),
          ),
        ),
        payment_instruction: v.optional(
          v.intersect([
            PaymentInstruction2Schema,
            v.pipe(
              v.any(),
              v.description(
                'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsFindEligibleMethods: t.procedure
    .input(FindEligibleMethodsRequestSchema)
    .output(FindEligibleMethodsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsRefundsRefundId: t.procedure
    .input(
      v.object({
        refund_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    )
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
