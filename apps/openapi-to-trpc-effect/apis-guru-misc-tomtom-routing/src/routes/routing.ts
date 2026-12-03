import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const routingRouter = t.router({
  getRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          origin: Schema.String,
          contentType: Schema.Literals(['xml', 'json', 'jsonp']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          fuelBudgetInLiters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            ),
          ),
          energyBudgetInkWh: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            ),
          ),
          timeBudgetInSec: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            ),
          ),
          callback: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('callback'))),
          report: Schema.optionalKey(Schema.Literal('effectiveSettings')),
          departAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          arriveAt: Schema.optionalKey(Schema.String),
          routeType: Schema.Literals(['fastest', 'shortest', 'eco', 'thrilling']).pipe(
            Schema.withDecodingDefault(Effect.succeed('fastest')),
          ),
          traffic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          avoid: Schema.optionalKey(Schema.String),
          travelMode: Schema.Literals([
            'car',
            'truck',
            'taxi',
            'bus',
            'van',
            'motorcycle',
            'bicycle',
            'pedestrian',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('car'))),
          hilliness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          windingness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          vehicleMaxSpeed: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleAxleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleLength: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleWidth: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleHeight: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleCommercial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          vehicleLoadType: Schema.optionalKey(Schema.String),
          constantSpeedConsumptionInLitersPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
          currentFuelInLiters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          auxiliaryPowerInLitersPerHour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          accelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          decelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          uphillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          downhillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          vehicleEngineType: Schema.Literals(['combustion', 'electric']).pipe(
            Schema.withDecodingDefault(Effect.succeed('combustion')),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          origin: Schema.String,
          contentType: Schema.Literals(['xml', 'json', 'jsonp']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          fuelBudgetInLiters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            ),
          ),
          energyBudgetInkWh: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            ),
          ),
          timeBudgetInSec: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            ),
          ),
          callback: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('callback'))),
          report: Schema.optionalKey(Schema.Literal('effectiveSettings')),
          departAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          arriveAt: Schema.optionalKey(Schema.String),
          routeType: Schema.Literals(['fastest', 'shortest', 'eco', 'thrilling']).pipe(
            Schema.withDecodingDefault(Effect.succeed('fastest')),
          ),
          traffic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          avoid: Schema.optionalKey(Schema.String),
          travelMode: Schema.Literals([
            'car',
            'truck',
            'taxi',
            'bus',
            'van',
            'motorcycle',
            'bicycle',
            'pedestrian',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('car'))),
          hilliness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          windingness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          vehicleMaxSpeed: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleAxleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleLength: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleWidth: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleHeight: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleCommercial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          vehicleLoadType: Schema.optionalKey(Schema.String),
          constantSpeedConsumptionInLitersPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
          currentFuelInLiters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          auxiliaryPowerInLitersPerHour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          accelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          decelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          uphillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          downhillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          vehicleEngineType: Schema.Literals(['combustion', 'electric']).pipe(
            Schema.withDecodingDefault(Effect.succeed('combustion')),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
          allowVignette: Schema.optionalKey(Schema.Array(Schema.String)),
          avoidAreas: Schema.optionalKey(
            Schema.Struct({
              rectangles: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    northEastCorner: Schema.optionalKey(
                      Schema.Struct({
                        latitude: Schema.optionalKey(Schema.String),
                        longitude: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    southWestCorner: Schema.optionalKey(
                      Schema.Struct({
                        latitude: Schema.optionalKey(Schema.String),
                        longitude: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          avoidVignette: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          locations: Schema.String,
          contentType: Schema.Literals(['xml', 'json', 'jsonp']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          maxAlternatives: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          alternativeType: Schema.Literals(['anyRoute', 'betterRoute']).pipe(
            Schema.withDecodingDefault(Effect.succeed('anyRoute')),
          ),
          minDeviationDistance: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          minDeviationTime: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          instructionsType: Schema.optionalKey(Schema.Literals(['coded', 'text', 'tagged'])),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-GB'))),
          computeBestOrder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routeRepresentation: Schema.Literals(['polyline', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('polyline')),
          ),
          computeTravelTimeFor: Schema.Literals(['none', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          vehicleHeading: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(359),
            ),
          ),
          sectionType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('travelMode'))),
          callback: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('callback'))),
          report: Schema.optionalKey(Schema.Literal('effectiveSettings')),
          departAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          arriveAt: Schema.optionalKey(Schema.String),
          routeType: Schema.Literals(['fastest', 'shortest', 'eco', 'thrilling']).pipe(
            Schema.withDecodingDefault(Effect.succeed('fastest')),
          ),
          traffic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          avoid: Schema.optionalKey(Schema.String),
          travelMode: Schema.Literals([
            'car',
            'truck',
            'taxi',
            'bus',
            'van',
            'motorcycle',
            'bicycle',
            'pedestrian',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('car'))),
          hilliness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          windingness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          vehicleMaxSpeed: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleAxleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleLength: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleWidth: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleHeight: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleCommercial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          vehicleLoadType: Schema.optionalKey(Schema.String),
          vehicleEngineType: Schema.Literals(['combustion', 'electric']).pipe(
            Schema.withDecodingDefault(Effect.succeed('combustion')),
          ),
          constantSpeedConsumptionInLitersPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
          currentFuelInLiters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          auxiliaryPowerInLitersPerHour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          accelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          decelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          uphillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          downhillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          locations: Schema.String,
          contentType: Schema.Literals(['xml', 'json', 'jsonp']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          maxAlternatives: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          alternativeType: Schema.Literals(['anyRoute', 'betterRoute']).pipe(
            Schema.withDecodingDefault(Effect.succeed('anyRoute')),
          ),
          minDeviationDistance: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          minDeviationTime: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          instructionsType: Schema.optionalKey(Schema.Literals(['coded', 'text', 'tagged'])),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-GB'))),
          computeBestOrder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routeRepresentation: Schema.Literals(['polyline', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('polyline')),
          ),
          computeTravelTimeFor: Schema.Literals(['none', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          vehicleHeading: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(359),
            ),
          ),
          sectionType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('travelMode'))),
          callback: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('callback'))),
          report: Schema.optionalKey(Schema.Literal('effectiveSettings')),
          departAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          arriveAt: Schema.optionalKey(Schema.String),
          routeType: Schema.Literals(['fastest', 'shortest', 'eco', 'thrilling']).pipe(
            Schema.withDecodingDefault(Effect.succeed('fastest')),
          ),
          traffic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          avoid: Schema.optionalKey(Schema.String),
          travelMode: Schema.Literals([
            'car',
            'truck',
            'taxi',
            'bus',
            'van',
            'motorcycle',
            'bicycle',
            'pedestrian',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('car'))),
          hilliness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          windingness: Schema.Literals(['low', 'normal', 'high']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          vehicleMaxSpeed: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleAxleWeight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          vehicleLength: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleWidth: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleHeight: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          vehicleCommercial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          vehicleLoadType: Schema.optionalKey(Schema.String),
          vehicleEngineType: Schema.Literals(['combustion', 'electric']).pipe(
            Schema.withDecodingDefault(Effect.succeed('combustion')),
          ),
          constantSpeedConsumptionInLitersPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
          currentFuelInLiters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          auxiliaryPowerInLitersPerHour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          accelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          decelerationEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          uphillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          downhillEfficiency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
          ),
          allowVignette: Schema.optionalKey(Schema.Array(Schema.String)),
          avoidAreas: Schema.optionalKey(
            Schema.Struct({
              rectangles: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    northEastCorner: Schema.optionalKey(
                      Schema.Struct({
                        latitude: Schema.optionalKey(Schema.String),
                        longitude: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    southWestCorner: Schema.optionalKey(
                      Schema.Struct({
                        latitude: Schema.optionalKey(Schema.String),
                        longitude: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          avoidVignette: Schema.optionalKey(Schema.Array(Schema.String)),
          supportingPoints: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
