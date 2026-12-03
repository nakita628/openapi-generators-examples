import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ItemsSchema, Response2Schema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPricingHubPrices: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        UtmCampaign: z
          .string()
          .default('summer')
          .meta({
            description:
              'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
          })
          .exactOptional(),
        UtmInternalCampaign: z
          .string()
          .default('sale')
          .meta({
            description:
              'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
          })
          .exactOptional(),
        UtmMedium: z
          .string()
          .default('social')
          .meta({
            description:
              'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
          })
          .exactOptional(),
        UtmSource: z
          .string()
          .default('facebook')
          .meta({
            description:
              'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
          })
          .exactOptional(),
        email: z
          .string()
          .default('customer@email.com')
          .meta({
            description: "The customer's email address. If there is no value, use an empty string",
          }),
        items: ItemsSchema,
        salesChannel: z
          .string()
          .default('1')
          .meta({ description: "Represents Checkout's sales channel" }),
      }),
    )
    .output(Response2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
