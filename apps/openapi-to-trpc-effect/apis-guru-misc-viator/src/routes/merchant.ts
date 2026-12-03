import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { BasicErrorModelSchema } from '../components'

const t = initTRPC.create()

export const merchantRouter = t.router({
  postMerchantCancellation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelItems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cancelCode: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                    jsonSchemaExamples: ['82'],
                  }),
                ),
                cancelDescription: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                    jsonSchemaExamples: [''],
                  }),
                ),
                distributorItemRef: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '**alphanumeric reference code** of the distributor item',
                    jsonSchemaExamples: ['JdpItin001'],
                  }),
                ),
                itemId: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '**numeric identifier** of item to cancel in itinerary',
                    jsonSchemaExamples: [330056],
                  }),
                ),
              }),
            ).annotate({ description: '**array** of objects detailing itinerary items to cancel' }),
          ),
          distributorRef: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**itinerary reference identifier** (partner defined) for the booking to cancel',
              jsonSchemaExamples: ['Jdp122'],
            }),
          ),
          itineraryId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: '**numeric identifier** for the itinerary',
              jsonSchemaExamples: [1234655],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BasicErrorModelSchema
          const M1 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({
                cancelItems: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      cancellationResponseDescription: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'See Response codes table',
                          jsonSchemaExamples: ['No further action required'],
                        }),
                      ),
                      cancellationResponseStatusCode: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                          jsonSchemaExamples: ['Confirmed'],
                        }),
                      ),
                      distributorItemRef: Schema.optionalKey(
                        Schema.String.annotate({
                          description: '**alphanumeric reference code** of the distributor item',
                          jsonSchemaExamples: ['ItinItemRef012'],
                        }),
                      ),
                      itemId: Schema.optionalKey(
                        Schema.String.annotate({
                          description: '**numeric identifier** of the item to cancel',
                          jsonSchemaExamples: ['600088255'],
                        }),
                      ),
                    }),
                  ).annotate({ description: '**array** of items to be cancelled' }),
                ),
                distributorRef: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '**reference code** for the distributor',
                    jsonSchemaExamples: ['ItinRef012'],
                  }),
                ),
                itineraryId: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '**numeric** identifier for the itinerary',
                    jsonSchemaExamples: [3331605],
                  }),
                ),
              }),
            ),
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
