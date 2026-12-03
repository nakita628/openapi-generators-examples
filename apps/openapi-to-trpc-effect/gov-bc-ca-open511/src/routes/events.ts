import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          status: Schema.Literals(['ALL', 'ACTIVE', 'ARCHIVED']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          severity: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('MAJOR'))),
          jurisdiction: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drivebc.ca')),
          ),
          event_type: Schema.Literals([
            'CONSTRUCTION',
            'SPECIAL_EVENT',
            'INCIDENT',
            'WEATHER_CONDITION',
            'ROAD_CONDITION',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('INCIDENT'))),
          created: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('>2015-09-01T12:00:00Z')),
          ),
          updated: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('>2015-09-01T12:00:00Z')),
          ),
          road_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Highway 99'))),
          area_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drivebc.ca/1'))),
          bbox: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-130,48,-116,60'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
