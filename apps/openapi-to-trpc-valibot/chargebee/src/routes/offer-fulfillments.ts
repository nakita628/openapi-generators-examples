import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HostedPageSchema, OfferFulfillmentSchema } from '../components'

const t = initTRPC.create()

export const offerFulfillmentsRouter = t.router({
  postOfferFulfillments: t.procedure
    .output(
      v.pipe(
        v.object({
          offer_fulfillment: v.pipe(
            OfferFulfillmentSchema,
            v.description('Represents the fulfillment created for the offer.\n'),
          ),
          hosted_page: v.optional(
            v.pipe(
              HostedPageSchema,
              v.description(
                "Represents the hosted page created for the offer. This is returned only if the selected offer option's `processing_type`\nis checkout.\n",
              ),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(v.object({ 'offer-fulfillment-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          offer_fulfillment: v.pipe(
            OfferFulfillmentSchema,
            v.description('Represents the fulfillment created for the offer.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(v.object({ 'offer-fulfillment-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          offer_fulfillment: v.pipe(
            OfferFulfillmentSchema,
            v.description('Represents the fulfillment created for the offer.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
