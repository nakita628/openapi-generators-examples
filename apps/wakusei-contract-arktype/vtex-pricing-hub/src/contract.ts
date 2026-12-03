import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        accountName: type('string'),
        'UtmCampaign?': type('string').describe(
          'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
        ),
        'UtmInternalCampaign?': type('string').describe(
          'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
        ),
        'UtmMedium?': type('string').describe(
          'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
        ),
        'UtmSource?': type('string').describe(
          'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
        ),
        email: type('string').describe(
          "The customer's email address. If there is no value, use an empty string",
        ),
        items: ItemsSchema,
        salesChannel: type('string').describe("Represents Checkout's sales channel"),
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
      type({
        'an?': type('string'),
        'active?': type('boolean').describe(
          'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
        ),
        appName: type('string').describe(
          'Name of the app that communicates with the external pricing source',
        ),
      }),
    ),
}
