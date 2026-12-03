import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const truckRouter = t.router({
  getTruckDirectionsOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDirectionsOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckDistanceOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDistanceOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'html']), 'json'),
        fromPoints: v.string(),
        toPoints: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
        maxPairs: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'html']), 'json'),
        fromPoints: v.string(),
        toPoints: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
        maxPairs: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckOptimalDirectionsOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckOptimalDirectionsOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckOptimalRouteOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckOptimalRouteOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckRouteOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckRouteOutputFormat: t.procedure
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
          4326,
        ),
        criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
        distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
        roundTrip: v.optional(v.boolean(), false),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(v.boolean(), false),
        truckRouteMultiplier: v.optional(v.pipe(v.number(), v.integer()), 9),
        partition: v.optional(v.string(), ''),
        disable: v.optional(v.string(), 'sc,tf,ev,td'),
        routeDescription: v.optional(v.string(), 'Routing results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
