import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContactObjectSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const paymentCardsRouter = t.router({
  getPaymentCards: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(PaymentCardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCards: t.procedure
    .input(z.xor([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]))
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentCardsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(PaymentCardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentCardsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        body: z.xor([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentCardsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        billingAddress: ContactObjectSchema.meta({
          description: 'The billing address.',
        }).exactOptional(),
        customFields: ResourceCustomFieldsSchema.exactOptional(),
        cvv: z
          .string()
          .meta({ description: "Card's cvv (card verification value)." })
          .exactOptional(),
        expMonth: z.int().meta({ description: "Card's expiration month." }).exactOptional(),
        expYear: z.int().meta({ description: "Card's expiration year." }).exactOptional(),
        stickyGatewayAccountId: ResourceIdSchema.meta({
          description: 'Sticky gateway account ID.',
        }).exactOptional(),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCardsIdDeactivation: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
