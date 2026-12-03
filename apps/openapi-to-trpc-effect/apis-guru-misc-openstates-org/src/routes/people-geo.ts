import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleGeoRouter = t.router({
  getPeopleGeo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lat: Schema.Number.annotate({ description: 'Latitude of point.' }),
          lng: Schema.Number.annotate({ description: 'Longitude of point.' }),
          include: Schema.Array(PersonIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional information to include in the response.' }),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
