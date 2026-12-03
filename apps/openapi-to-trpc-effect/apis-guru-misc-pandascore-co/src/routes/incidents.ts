import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IncidentModifiedAtSchema,
  IncidentsSchema,
  TypeOverIncidentsSchema,
  VideogameOverIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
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
          type: Schema.optionalKey(TypeOverIncidentsSchema),
          since: Schema.optionalKey(IncidentModifiedAtSchema),
          videogame: Schema.optionalKey(VideogameOverIncidentsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IncidentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
