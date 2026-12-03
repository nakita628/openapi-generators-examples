import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversionSourceMetricsSchema } from '../components'

const t = initTRPC.create()

export const ecommerceRouter = t.router({
  postEcommerceActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEcommerceAttributionMetrics: t.procedure
    .input(
      v.partial(
        v.object({
          periodFrom: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-01-02T00:00:00Z'] }),
          ),
          periodTo: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-01-03T00:00:00Z'] }),
          ),
          'emailCampaignId[]': v.array(v.pipe(v.string(), v.metadata({ examples: ['sale'] }))),
          'smsCampaignId[]': v.array(v.string()),
          'automationWorkflowEmailId[]': v.array(v.string()),
          'automationWorkflowSmsId[]': v.array(v.string()),
        }),
      ),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(ConversionSourceMetricsSchema),
          v.description('List of conversion attribution metrics'),
          v.metadata({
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
        ),
        totals: v.pipe(
          v.object({
            averageBasket: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            ordersCount: v.number(),
            revenue: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          }),
          v.description('Attribution list aggregated totals'),
          v.metadata({ examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionMetricsConversionSourceConversionSourceId: t.procedure
    .input(
      v.object({
        conversionSource: v.picklist([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: v.pipe(v.string(), v.metadata({ examples: ['sale'] })),
      }),
    )
    .output(
      v.intersect([ConversionSourceMetricsSchema, v.object({ newCustomersCount: v.number() })]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionProductsConversionSourceConversionSourceId: t.procedure
    .input(
      v.object({
        conversionSource: v.picklist([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: v.pipe(v.string(), v.metadata({ examples: ['sale'] })),
      }),
    )
    .output(
      v.object({
        products: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
              imageUrl: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
                ),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Milky Way Galaxy'] }))),
              ordersCount: v.optional(
                v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
              ),
              price: v.optional(
                v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.metadata({ examples: [1000] }),
                ),
              ),
              revenue: v.optional(
                v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.metadata({ examples: [999.99] }),
                ),
              ),
              sku: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sku-1'] }))),
              url: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['https://mydomain.com/products/alpina-panoma-classic'] }),
                ),
              ),
            }),
          ),
          v.description('List of attributed products'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceConfigDisplayCurrency: t.procedure
    .output(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('ISO 4217 compliant display currency code'),
          v.metadata({ examples: ['EUR'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEcommerceConfigDisplayCurrency: t.procedure
    .input(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('ISO 4217 compliant display currency code'),
          v.metadata({ examples: ['EUR'] }),
        ),
      }),
    )
    .output(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('ISO 4217 compliant display currency code'),
          v.metadata({ examples: ['EUR'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
