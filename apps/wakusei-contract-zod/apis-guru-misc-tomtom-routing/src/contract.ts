import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getRoutingVersionNumberCalculateReachableRangeOriginContentType: oc
    .route({
      method: 'GET',
      path: '/routing/{versionNumber}/calculateReachableRange/{origin}/{contentType}',
      tags: ['Routing'],
      summary: 'Reachable Range',
      description: 'Calculates a set of locations that can be reached from the origin point.',
      successDescription:
        'OK: a range was calculated and the body of the response contains the polygon description and further data.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        origin: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        fuelBudgetInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        energyBudgetInkWh: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        timeBudgetInSec: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    ),
  postRoutingVersionNumberCalculateReachableRangeOriginContentType: oc
    .route({
      method: 'POST',
      path: '/routing/{versionNumber}/calculateReachableRange/{origin}/{contentType}',
      tags: ['Routing'],
      summary: 'Reachable Range',
      description:
        'Calculates a set of locations that can be reached from the origin point. POST method handles additionally parameters: <em>supportingPoints</em>, <em>allowVignette</em>, <em>avoidVignette</em>, <em>avoidAreas</em>.',
      successDescription:
        'OK: a range was calculated and the body of the response contains the polygon description and further data.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        origin: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        fuelBudgetInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        energyBudgetInkWh: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        timeBudgetInSec: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        allowVignette: z.array(z.string()).exactOptional(),
        avoidAreas: z
          .object({
            rectangles: z
              .array(
                z.object({
                  northEastCorner: z
                    .object({
                      latitude: z.string().exactOptional(),
                      longitude: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  southWestCorner: z
                    .object({
                      latitude: z.string().exactOptional(),
                      longitude: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        avoidVignette: z.array(z.string()).exactOptional(),
      }),
    ),
  getRoutingVersionNumberCalculateRouteLocationsContentType: oc
    .route({
      method: 'GET',
      path: '/routing/{versionNumber}/calculateRoute/{locations}/{contentType}',
      tags: ['Routing'],
      summary: 'Calculate Route',
      description: 'Calculates a route between an origin and a destination.',
      successDescription:
        'OK: a route was calculated and the body of the response contains the route description and any other requested data.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        locations: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        maxAlternatives: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5),
          )
          .default(0)
          .exactOptional(),
        alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
        minDeviationDistance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        minDeviationTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
        language: z.string().default('en-GB').exactOptional(),
        computeBestOrder: z.stringbool().default(false).exactOptional(),
        routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
        computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
        vehicleHeading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(359),
          )
          .exactOptional(),
        sectionType: z.string().default('travelMode').exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    ),
  postRoutingVersionNumberCalculateRouteLocationsContentType: oc
    .route({
      method: 'POST',
      path: '/routing/{versionNumber}/calculateRoute/{locations}/{contentType}',
      tags: ['Routing'],
      summary: 'Calculate Route',
      description:
        'Calculates a route between an origin and a destination. POST method handles additionally parameters: <em>supportingPoints</em>, <em>allowVignette</em>, <em>avoidVignette</em>, <em>avoidAreas</em>.',
      successDescription:
        'OK: a route was calculated and the body of the response contains the route description and any other requested data.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        locations: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        maxAlternatives: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5),
          )
          .default(0)
          .exactOptional(),
        alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
        minDeviationDistance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        minDeviationTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
        language: z.string().default('en-GB').exactOptional(),
        computeBestOrder: z.stringbool().default(false).exactOptional(),
        routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
        computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
        vehicleHeading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(359),
          )
          .exactOptional(),
        sectionType: z.string().default('travelMode').exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        allowVignette: z.array(z.string()).exactOptional(),
        avoidAreas: z
          .object({
            rectangles: z
              .array(
                z.object({
                  northEastCorner: z
                    .object({
                      latitude: z.string().exactOptional(),
                      longitude: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  southWestCorner: z
                    .object({
                      latitude: z.string().exactOptional(),
                      longitude: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        avoidVignette: z.array(z.string()).exactOptional(),
        supportingPoints: z
          .array(
            z.object({
              latitude: z.string().exactOptional(),
              longitude: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
}
