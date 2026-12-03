import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ItemsSchema, Response2Schema } from './components'

export const contract = {
  postApiPricingHubPrices: oc
    .route({
      method: 'POST',
      path: '/api/pricing-hub/prices',
      tags: ['Pricing Hub Prices'],
      summary: 'Get Prices',
      description:
        'This route retrieves and applies prices for the items that are passed in the request. Pricing Hub will select the pricing method that will be used for each item and will fetch their respective price from the selected pricing method. \r\n\r\n>ℹ️ > This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
    })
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
    .output(Response2Schema),
  putConfig: oc
    .route({
      method: 'PUT',
      path: '/config',
      tags: ['Pricing Hub Prices'],
      summary: 'Configure External Price Source',
      description:
        'This route facilitates setting up an external price source in Pricing Hub. It also allows you to activate or deactivate that source in a given account. \r\n\r\n>ℹ️ This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
    })
    .input(
      z.object({
        an: z
          .string()
          .meta({ examples: ['apiexamples'] })
          .exactOptional(),
        active: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
          })
          .exactOptional(),
        appName: z
          .string()
          .meta({
            description: 'Name of the app that communicates with the external pricing source',
          }),
      }),
    ),
}
