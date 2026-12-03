import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        UtmCampaign: v.optional(
          v.pipe(
            v.optional(v.string(), 'summer'),
            v.description(
              'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
            ),
          ),
        ),
        UtmInternalCampaign: v.optional(
          v.pipe(
            v.optional(v.string(), 'sale'),
            v.description(
              'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
            ),
          ),
        ),
        UtmMedium: v.optional(
          v.pipe(
            v.optional(v.string(), 'social'),
            v.description(
              'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
            ),
          ),
        ),
        UtmSource: v.optional(
          v.pipe(
            v.optional(v.string(), 'facebook'),
            v.description(
              'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
            ),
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
      v.object({
        an: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] }))),
        active: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
            ),
          ),
        ),
        appName: v.pipe(
          v.string(),
          v.description('Name of the app that communicates with the external pricing source'),
        ),
      }),
    ),
}
