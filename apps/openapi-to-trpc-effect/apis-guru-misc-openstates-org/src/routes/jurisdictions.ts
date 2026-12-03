import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
  JurisdictionSchema,
} from '../components'

const t = initTRPC.create()

export const jurisdictionsRouter = t.router({
  getJurisdictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          classification: Schema.optionalKey(
            JurisdictionClassificationSchema.annotate({
              description: 'Filter returned jurisdictions by type.',
            }),
          ),
          include: Schema.Array(JurisdictionIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional information to include in response.' }),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(52)),
          ),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JurisdictionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJurisdictionsJurisdictionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction_id: Schema.String,
          include: Schema.Array(JurisdictionIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional includes for the Jurisdiction response.' }),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JurisdictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
