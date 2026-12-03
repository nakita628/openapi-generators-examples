import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesSeatdetailsAircraftCodeCabinCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aircraftCode: Schema.String,
          cabinCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('C'))),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
