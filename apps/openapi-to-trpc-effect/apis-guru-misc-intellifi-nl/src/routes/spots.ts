import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  IdReadOnlySchema,
  IsOnlineSchema,
  RequestCounterSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SerialNumberSchema,
  SpotGetSchema,
  SpotSetCreateSchema,
  SpotSetSchema,
  SpotUpdateSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const spotsRouter = t.router({
  getSpots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after_id: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          before_id: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          from_id: Schema.optionalKey(Schema.String),
          id_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          populate: Schema.optionalKey(Schema.String),
          results_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          select: Schema.optionalKey(Schema.String),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-id'))),
          until: Schema.optionalKey(Schema.String),
          until_id: Schema.optionalKey(Schema.String),
          timeout_s: Schema.optionalKey(Schema.Number),
          id: Schema.optionalKey(IdReadOnlySchema),
          time_created: Schema.optionalKey(TimeCreatedSchema),
          time_updated: Schema.optionalKey(TimeUpdatedSchema),
          is_online: Schema.optionalKey(IsOnlineSchema),
          request_counter: Schema.optionalKey(RequestCounterSchema),
          serial_number: Schema.optionalKey(SerialNumberSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ResponseEnvelopeSchema
          const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(SpotGetSchema)) })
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
  getSpotsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpotGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: SpotUpdateSchema })))
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsIdSets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpotSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpotsIdSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: SpotSetCreateSchema })),
    )
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsIdSetsSetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, setId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpotSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsIdSetsSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          setId: Schema.String,
          delete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
