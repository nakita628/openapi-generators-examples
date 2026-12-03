import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { ConversionSourceMetricsSchema } from '../components'

const t = initTRPC.create()

export const ecommerceRouter = t.router({
  postEcommerceActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEcommerceAttributionMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          periodFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-01-02T00:00:00Z'] }),
          ),
          periodTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-01-03T00:00:00Z'] }),
          ),
          'emailCampaignId[]': Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['sale'] })),
          ),
          'smsCampaignId[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'automationWorkflowEmailId[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'automationWorkflowSmsId[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(ConversionSourceMetricsSchema).annotate({
            description: 'List of conversion attribution metrics',
            jsonSchemaExamples: [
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
          totals: Schema.Struct({
            averageBasket: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
            ordersCount: Schema.Number,
            revenue: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          }).annotate({
            description: 'Attribution list aggregated totals',
            jsonSchemaExamples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionMetricsConversionSourceConversionSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversionSource: Schema.Literals([
            'email_campaign',
            'sms_campaign',
            'automation_workflow_email',
            'automation_workflow_sms',
          ]),
          conversionSourceId: Schema.String.annotate({ jsonSchemaExamples: ['sale'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ConversionSourceMetricsSchema
          const M1 = Schema.Struct({ newCustomersCount: Schema.Number })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionProductsConversionSourceConversionSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversionSource: Schema.Literals([
            'email_campaign',
            'sms_campaign',
            'automation_workflow_email',
            'automation_workflow_sms',
          ]),
          conversionSourceId: Schema.String.annotate({ jsonSchemaExamples: ['sale'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          products: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
              imageUrl: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Milky Way Galaxy'] }),
              ),
              ordersCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
              ),
              price: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1000] }),
              ),
              revenue: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [999.99] }),
              ),
              sku: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sku-1'] })),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['https://mydomain.com/products/alpina-panoma-classic'],
                }),
              ),
            }),
          ).annotate({ description: 'List of attributed products' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceConfigDisplayCurrency: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'ISO 4217 compliant display currency code',
            jsonSchemaExamples: ['EUR'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEcommerceConfigDisplayCurrency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'ISO 4217 compliant display currency code',
            jsonSchemaExamples: ['EUR'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'ISO 4217 compliant display currency code',
            jsonSchemaExamples: ['EUR'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
