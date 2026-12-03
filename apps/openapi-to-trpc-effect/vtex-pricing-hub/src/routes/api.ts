import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ItemsSchema, Response2Schema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPricingHubPrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          UtmCampaign: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('summer')),
          ).annotate({
            description:
              'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
          }),
          UtmInternalCampaign: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('sale')),
          ).annotate({
            description:
              'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
          }),
          UtmMedium: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('social')),
          ).annotate({
            description:
              'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
          }),
          UtmSource: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('facebook')),
          ).annotate({
            description:
              'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
          }),
          email: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('customer@email.com')),
          ).annotate({
            description: "The customer's email address. If there is no value, use an empty string",
          }),
          items: ItemsSchema,
          salesChannel: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ).annotate({ description: "Represents Checkout's sales channel" }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Response2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
