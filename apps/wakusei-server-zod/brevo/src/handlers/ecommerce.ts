import { os } from '@orpc/server'
import * as z from 'zod'
import { ConversionSourceMetricsSchema } from '../components'

export const postEcommerceActivate = os
  .route({
    method: 'POST',
    path: '/ecommerce/activate',
    tags: ['Ecommerce'],
    summary: 'Activate the eCommerce app',
    description: 'Getting access to Brevo eCommerce.',
    successDescription: 'eCommerce activation is in process, please wait for 5 minutes.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceAttributionMetrics = os
  .route({
    method: 'GET',
    path: '/ecommerce/attribution/metrics',
    tags: ['Ecommerce'],
    summary: 'Get attribution metrics for one or more Brevo campaigns or workflows',
    description:
      'Retrieve aggregated ecommerce attribution metrics for one or more Brevo email campaigns, SMS campaigns, or automation workflows. You can optionally filter by a date range using `periodFrom` and `periodTo` in RFC3339 format. The response includes per-source metrics (orders count, revenue, and average basket) as well as aggregated totals across all requested sources.',
  })
  .input(
    z.object({
      periodFrom: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2022-01-02T00:00:00Z'] })
        .exactOptional(),
      periodTo: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2022-01-03T00:00:00Z'] })
        .exactOptional(),
      'emailCampaignId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: ['sale'] })),
        )
        .exactOptional(),
      'smsCampaignId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'automationWorkflowEmailId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'automationWorkflowSmsId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      results: z.array(ConversionSourceMetricsSchema).meta({
        description: 'List of conversion attribution metrics',
        examples: [
          [
            {
              averageBasket: 3,
              conversionSource: 'email_campaign',
              id: 'sale01',
              ordersCount: 300,
              revenue: 900,
            },
            {
              averageBasket: 4,
              conversionSource: 'email_campaign',
              id: 'sale02',
              ordersCount: 200,
              revenue: 800,
            },
          ],
        ],
      }),
      totals: z
        .object({ averageBasket: z.float32(), ordersCount: z.number(), revenue: z.float32() })
        .meta({
          description: 'Attribution list aggregated totals',
          examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceAttributionMetricsConversionSourceConversionSourceId = os
  .route({
    method: 'GET',
    path: '/ecommerce/attribution/metrics/{conversionSource}/{conversionSourceId}',
    tags: ['Ecommerce'],
    summary: 'Get detailed attribution metrics for a single Brevo campaign or workflow',
    description:
      'Retrieve detailed attribution metrics for a single Brevo campaign or automation workflow, identified by its conversion source type and ID. The response includes orders count, revenue, average basket value, and the number of new customers attributed to that specific campaign or workflow.',
  })
  .input(
    z.object({
      conversionSource: z.enum([
        'email_campaign',
        'sms_campaign',
        'automation_workflow_email',
        'automation_workflow_sms',
      ]),
      conversionSourceId: z.string().meta({ examples: ['sale'] }),
    }),
  )
  .output(
    z.intersection(ConversionSourceMetricsSchema, z.object({ newCustomersCount: z.number() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceAttributionProductsConversionSourceConversionSourceId = os
  .route({
    method: 'GET',
    path: '/ecommerce/attribution/products/{conversionSource}/{conversionSourceId}',
    tags: ['Ecommerce'],
    summary: 'Get attributed product sales for a single Brevo campaign or workflow',
    description:
      'Retrieve the list of products whose sales have been attributed to a specific Brevo campaign or automation workflow. Each product entry includes its ID, name, SKU, image URL, product URL, price, revenue, and orders count. The conversion source type must be one of `email_campaign`, `sms_campaign`, `automation_workflow_email`, or `automation_workflow_sms`.',
  })
  .input(
    z.object({
      conversionSource: z.enum([
        'email_campaign',
        'sms_campaign',
        'automation_workflow_email',
        'automation_workflow_sms',
      ]),
      conversionSourceId: z.string().meta({ examples: ['sale'] }),
    }),
  )
  .output(
    z.object({
      products: z
        .array(
          z.object({
            id: z.string().meta({ examples: ['1'] }),
            imageUrl: z
              .string()
              .meta({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Milky Way Galaxy'] })
              .exactOptional(),
            ordersCount: z
              .int()
              .meta({ examples: [200] })
              .exactOptional(),
            price: z
              .float32()
              .meta({ examples: [1000] })
              .exactOptional(),
            revenue: z
              .float32()
              .meta({ examples: [999.99] })
              .exactOptional(),
            sku: z
              .string()
              .meta({ examples: ['sku-1'] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['https://mydomain.com/products/alpina-panoma-classic'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of attributed products' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceConfigDisplayCurrency = os
  .route({
    method: 'GET',
    path: '/ecommerce/config/displayCurrency',
    tags: ['Ecommerce'],
    summary: 'Get the ISO 4217 compliant display currency code for your Brevo account',
    description:
      'Retrieve the ISO 4217 display currency code currently configured for your Brevo ecommerce account. This currency is used to display monetary values across the ecommerce dashboard and reports. Returns a `403` error if ecommerce is not activated on the account.',
  })
  .output(
    z.object({
      code: z
        .string()
        .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEcommerceConfigDisplayCurrency = os
  .route({
    method: 'POST',
    path: '/ecommerce/config/displayCurrency',
    tags: ['Ecommerce'],
    summary: 'Set the ISO 4217 compliant display currency code for your Brevo account',
    description:
      'Set or update the ISO 4217 display currency code for your Brevo ecommerce account. This currency determines how monetary values are displayed in the ecommerce dashboard and reports. The provided currency code must be a valid ISO 4217 code; invalid codes result in a `422` error. Returns a `403` error if ecommerce is not activated on the account.',
  })
  .input(
    z.object({
      code: z
        .string()
        .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
    }),
  )
  .output(
    z.object({
      code: z
        .string()
        .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
