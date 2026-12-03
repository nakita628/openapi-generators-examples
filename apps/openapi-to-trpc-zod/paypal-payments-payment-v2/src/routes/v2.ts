import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    )
    .output(Authorization2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdCapture: t.procedure
    .input(
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
        body: CaptureRequestSchema,
      }),
    )
    .output(Capture2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdReauthorize: t.procedure
    .input(
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
        amount: z
          .intersection(
            MoneySchema,
            z.any().meta({ description: 'The amount to reauthorize for an authorized payment.' }),
          )
          .exactOptional(),
      }),
    )
    .output(Authorization2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdVoid: t.procedure
    .input(
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    )
    .output(Authorization2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsCapturesCaptureId: t.procedure
    .input(
      z.object({
        capture_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    )
    .output(Capture2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsCapturesCaptureIdRefund: t.procedure
    .input(
      z.object({
        capture_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
        amount: z
          .intersection(
            MoneySchema,
            z
              .any()
              .meta({
                description:
                  'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
              }),
          )
          .exactOptional(),
        custom_id: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(127)
          .meta({
            description:
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
          })
          .exactOptional(),
        invoice_id: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(127)
          .meta({
            description:
              'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
          })
          .exactOptional(),
        note_to_payer: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(255)
          .meta({
            description:
              "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
          })
          .exactOptional(),
        payment_instruction: z
          .intersection(
            PaymentInstruction2Schema,
            z
              .any()
              .meta({
                description:
                  'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
              }),
          )
          .exactOptional(),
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
      z.object({
        refund_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    )
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
