import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HostedPageSchema, OfferFulfillmentSchema } from '../components'

const t = initTRPC.create()

export const offerFulfillmentsRouter = t.router({
  postOfferFulfillments: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offer_fulfillment: OfferFulfillmentSchema.annotate({
            description: 'Represents the fulfillment created for the offer.\n',
          }),
          hosted_page: Schema.optionalKey(
            HostedPageSchema.annotate({
              description:
                "Represents the hosted page created for the offer. This is returned only if the selected offer option's `processing_type`\nis checkout.\n",
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'offer-fulfillment-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offer_fulfillment: OfferFulfillmentSchema.annotate({
            description: 'Represents the fulfillment created for the offer.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'offer-fulfillment-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offer_fulfillment: OfferFulfillmentSchema.annotate({
            description: 'Represents the fulfillment created for the offer.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
