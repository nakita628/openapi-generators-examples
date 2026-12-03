import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          sort: v.array(v.string()),
          q: v.string(),
          expand: v.string(),
        }),
      ),
    )
    .output(v.array(PaymentCardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCards: t.procedure
    .input(v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]))
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentCardsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentCardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentCardsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentCardsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        billingAddress: v.optional(
          v.pipe(ContactObjectSchema, v.description('The billing address.')),
        ),
        customFields: v.optional(ResourceCustomFieldsSchema),
        cvv: v.optional(v.pipe(v.string(), v.description("Card's cvv (card verification value)."))),
        expMonth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration month.")),
        ),
        expYear: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration year.")),
        ),
        stickyGatewayAccountId: v.optional(
          v.pipe(ResourceIdSchema, v.description('Sticky gateway account ID.')),
        ),
      }),
    )
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCardsIdDeactivation: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
