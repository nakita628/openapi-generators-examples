import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HostedPageSchema, OfferFulfillmentSchema } from '../components'

const t = initTRPC.create()

export const offerFulfillmentsRouter = t.router({
  postOfferFulfillments: t.procedure
    .output(
      z
        .object({
          offer_fulfillment: OfferFulfillmentSchema.meta({
            description: 'Represents the fulfillment created for the offer.\n',
          }),
          hosted_page: HostedPageSchema.meta({
            description:
              "Represents the hosted page created for the offer. This is returned only if the selected offer option's `processing_type`\nis checkout.\n",
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(z.object({ 'offer-fulfillment-id': z.string() }))
    .output(
      z
        .object({
          offer_fulfillment: OfferFulfillmentSchema.meta({
            description: 'Represents the fulfillment created for the offer.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(z.object({ 'offer-fulfillment-id': z.string() }))
    .output(
      z
        .object({
          offer_fulfillment: OfferFulfillmentSchema.meta({
            description: 'Represents the fulfillment created for the offer.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
