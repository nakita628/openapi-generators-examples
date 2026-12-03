import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OrgClassificationSchema, PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by jurisdiction name or id.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by name, case-insensitive match.' }),
          ),
          id: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description: 'Filter by id, can be specified multiple times for multiple people.',
            }),
          org_classification: Schema.optionalKey(
            OrgClassificationSchema.annotate({ description: 'Filter by current role.' }),
          ),
          district: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by district name.' }),
          ),
          include: Schema.Array(PersonIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional information to include in response.' }),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
