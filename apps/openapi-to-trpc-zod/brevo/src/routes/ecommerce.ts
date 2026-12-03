import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConversionSourceMetricsSchema } from '../components'

const t = initTRPC.create()

export const ecommerceRouter = t.router({
  postEcommerceActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEcommerceAttributionMetrics: t.procedure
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
        'emailCampaignId[]': z.array(z.string().meta({ examples: ['sale'] })).exactOptional(),
        'smsCampaignId[]': z.array(z.string()).exactOptional(),
        'automationWorkflowEmailId[]': z.array(z.string()).exactOptional(),
        'automationWorkflowSmsId[]': z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionMetricsConversionSourceConversionSourceId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionProductsConversionSourceConversionSourceId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceConfigDisplayCurrency: t.procedure
    .output(
      z.object({
        code: z
          .string()
          .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEcommerceConfigDisplayCurrency: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
