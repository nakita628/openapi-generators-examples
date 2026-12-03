import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ItemsSchema, Response2Schema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPricingHubPrices: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        UtmCampaign: v.pipe(
          v.optional(v.string(), 'summer'),
          v.description(
            'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
          ),
        ),
        UtmInternalCampaign: v.pipe(
          v.optional(v.string(), 'sale'),
          v.description(
            'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
          ),
        ),
        UtmMedium: v.pipe(
          v.optional(v.string(), 'social'),
          v.description(
            'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
          ),
        ),
        UtmSource: v.pipe(
          v.optional(v.string(), 'facebook'),
          v.description(
            'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
          ),
        ),
        email: v.pipe(
          v.optional(v.string(), 'customer@email.com'),
          v.description("The customer's email address. If there is no value, use an empty string"),
        ),
        items: ItemsSchema,
        salesChannel: v.pipe(
          v.optional(v.string(), '1'),
          v.description("Represents Checkout's sales channel"),
        ),
      }),
    )
    .output(Response2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
