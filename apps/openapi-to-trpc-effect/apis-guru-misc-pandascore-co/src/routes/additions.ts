import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AdditionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverAdditionIncidentsSchema,
  VideogameOverAdditionIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const additionsRouter = t.router({
  getAdditions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          type: Schema.optionalKey(TypeOverAdditionIncidentsSchema),
          since: Schema.optionalKey(IncidentModifiedAtSchema),
          videogame: Schema.optionalKey(VideogameOverAdditionIncidentsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdditionIncidentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
