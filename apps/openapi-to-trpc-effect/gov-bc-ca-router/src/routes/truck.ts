import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const truckRouter = t.router({
  getTruckDirectionsOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDirectionsOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckDistanceOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDistanceOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          fromPoints: Schema.String,
          toPoints: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
          maxPairs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          fromPoints: Schema.String,
          toPoints: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
          maxPairs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckOptimalDirectionsOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckOptimalDirectionsOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckOptimalRouteOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckOptimalRouteOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckRouteOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckRouteOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          points: Schema.String,
          outputSRS: Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefault(Effect.succeed('km')),
          ),
          roundTrip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          truckRouteMultiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ),
          partition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          disable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sc,tf,ev,td'))),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Routing results')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
