import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const routingRouter = t.router({
  getRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        origin: v.string(),
        contentType: v.optional(v.picklist(['xml', 'json', 'jsonp']), 'xml'),
        fuelBudgetInLiters: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ),
        energyBudgetInkWh: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ),
        timeBudgetInSec: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ),
        callback: v.optional(v.string(), 'callback'),
        report: v.optional(v.literal('effectiveSettings')),
        departAt: v.optional(v.string(), 'now'),
        arriveAt: v.optional(v.string()),
        routeType: v.optional(v.picklist(['fastest', 'shortest', 'eco', 'thrilling']), 'fastest'),
        traffic: v.optional(v.boolean(), true),
        avoid: v.optional(v.string()),
        travelMode: v.optional(
          v.picklist(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian']),
          'car',
        ),
        hilliness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        windingness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        vehicleMaxSpeed: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleAxleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleLength: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleWidth: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleHeight: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleCommercial: v.optional(v.boolean(), false),
        vehicleLoadType: v.optional(v.string()),
        constantSpeedConsumptionInLitersPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
        currentFuelInLiters: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        auxiliaryPowerInLitersPerHour: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        fuelEnergyDensityInMJoulesPerLiter: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        accelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        decelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        uphillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        downhillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        vehicleEngineType: v.optional(v.picklist(['combustion', 'electric']), 'combustion'),
        constantSpeedConsumptionInkWhPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        origin: v.string(),
        contentType: v.optional(v.picklist(['xml', 'json', 'jsonp']), 'xml'),
        fuelBudgetInLiters: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ),
        energyBudgetInkWh: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ),
        timeBudgetInSec: v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ),
        callback: v.optional(v.string(), 'callback'),
        report: v.optional(v.literal('effectiveSettings')),
        departAt: v.optional(v.string(), 'now'),
        arriveAt: v.optional(v.string()),
        routeType: v.optional(v.picklist(['fastest', 'shortest', 'eco', 'thrilling']), 'fastest'),
        traffic: v.optional(v.boolean(), true),
        avoid: v.optional(v.string()),
        travelMode: v.optional(
          v.picklist(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian']),
          'car',
        ),
        hilliness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        windingness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        vehicleMaxSpeed: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleAxleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleLength: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleWidth: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleHeight: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleCommercial: v.optional(v.boolean(), false),
        vehicleLoadType: v.optional(v.string()),
        constantSpeedConsumptionInLitersPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
        currentFuelInLiters: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        auxiliaryPowerInLitersPerHour: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        fuelEnergyDensityInMJoulesPerLiter: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        accelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        decelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        uphillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        downhillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        vehicleEngineType: v.optional(v.picklist(['combustion', 'electric']), 'combustion'),
        constantSpeedConsumptionInkWhPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
        allowVignette: v.optional(v.array(v.string())),
        avoidAreas: v.optional(
          v.partial(
            v.object({
              rectangles: v.array(
                v.partial(
                  v.object({
                    northEastCorner: v.partial(
                      v.object({ latitude: v.string(), longitude: v.string() }),
                    ),
                    southWestCorner: v.partial(
                      v.object({ latitude: v.string(), longitude: v.string() }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        avoidVignette: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        locations: v.string(),
        contentType: v.optional(v.picklist(['xml', 'json', 'jsonp']), 'xml'),
        maxAlternatives: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
          0,
        ),
        alternativeType: v.optional(v.picklist(['anyRoute', 'betterRoute']), 'anyRoute'),
        minDeviationDistance: v.optional(v.pipe(v.number(), v.integer()), 0),
        minDeviationTime: v.optional(v.pipe(v.number(), v.integer()), 0),
        instructionsType: v.optional(v.picklist(['coded', 'text', 'tagged'])),
        language: v.optional(v.string(), 'en-GB'),
        computeBestOrder: v.optional(v.boolean(), false),
        routeRepresentation: v.optional(v.picklist(['polyline', 'none']), 'polyline'),
        computeTravelTimeFor: v.optional(v.picklist(['none', 'all']), 'none'),
        vehicleHeading: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359))),
        sectionType: v.optional(v.string(), 'travelMode'),
        callback: v.optional(v.string(), 'callback'),
        report: v.optional(v.literal('effectiveSettings')),
        departAt: v.optional(v.string(), 'now'),
        arriveAt: v.optional(v.string()),
        routeType: v.optional(v.picklist(['fastest', 'shortest', 'eco', 'thrilling']), 'fastest'),
        traffic: v.optional(v.boolean(), true),
        avoid: v.optional(v.string()),
        travelMode: v.optional(
          v.picklist(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian']),
          'car',
        ),
        hilliness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        windingness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        vehicleMaxSpeed: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleAxleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleLength: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleWidth: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleHeight: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleCommercial: v.optional(v.boolean(), false),
        vehicleLoadType: v.optional(v.string()),
        vehicleEngineType: v.optional(v.picklist(['combustion', 'electric']), 'combustion'),
        constantSpeedConsumptionInLitersPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
        currentFuelInLiters: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        auxiliaryPowerInLitersPerHour: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        fuelEnergyDensityInMJoulesPerLiter: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        accelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        decelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        uphillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        downhillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        constantSpeedConsumptionInkWhPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(1),
        locations: v.string(),
        contentType: v.optional(v.picklist(['xml', 'json', 'jsonp']), 'xml'),
        maxAlternatives: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
          0,
        ),
        alternativeType: v.optional(v.picklist(['anyRoute', 'betterRoute']), 'anyRoute'),
        minDeviationDistance: v.optional(v.pipe(v.number(), v.integer()), 0),
        minDeviationTime: v.optional(v.pipe(v.number(), v.integer()), 0),
        instructionsType: v.optional(v.picklist(['coded', 'text', 'tagged'])),
        language: v.optional(v.string(), 'en-GB'),
        computeBestOrder: v.optional(v.boolean(), false),
        routeRepresentation: v.optional(v.picklist(['polyline', 'none']), 'polyline'),
        computeTravelTimeFor: v.optional(v.picklist(['none', 'all']), 'none'),
        vehicleHeading: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359))),
        sectionType: v.optional(v.string(), 'travelMode'),
        callback: v.optional(v.string(), 'callback'),
        report: v.optional(v.literal('effectiveSettings')),
        departAt: v.optional(v.string(), 'now'),
        arriveAt: v.optional(v.string()),
        routeType: v.optional(v.picklist(['fastest', 'shortest', 'eco', 'thrilling']), 'fastest'),
        traffic: v.optional(v.boolean(), true),
        avoid: v.optional(v.string()),
        travelMode: v.optional(
          v.picklist(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian']),
          'car',
        ),
        hilliness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        windingness: v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
        vehicleMaxSpeed: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleAxleWeight: v.optional(v.pipe(v.number(), v.integer()), 0),
        vehicleLength: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleWidth: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleHeight: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        vehicleCommercial: v.optional(v.boolean(), false),
        vehicleLoadType: v.optional(v.string()),
        vehicleEngineType: v.optional(v.picklist(['combustion', 'electric']), 'combustion'),
        constantSpeedConsumptionInLitersPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
        currentFuelInLiters: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        auxiliaryPowerInLitersPerHour: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        fuelEnergyDensityInMJoulesPerLiter: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        accelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        decelerationEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        uphillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        downhillEfficiency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        constantSpeedConsumptionInkWhPerHundredkm: v.optional(
          v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
        ),
        allowVignette: v.optional(v.array(v.string())),
        avoidAreas: v.optional(
          v.partial(
            v.object({
              rectangles: v.array(
                v.partial(
                  v.object({
                    northEastCorner: v.partial(
                      v.object({ latitude: v.string(), longitude: v.string() }),
                    ),
                    southWestCorner: v.partial(
                      v.object({ latitude: v.string(), longitude: v.string() }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        avoidVignette: v.optional(v.array(v.string())),
        supportingPoints: v.optional(
          v.array(v.partial(v.object({ latitude: v.string(), longitude: v.string() }))),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
