import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const routingRouter = t.router({
  getRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        origin: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        fuelBudgetInLiters: z.float32().min(0).exactOptional(),
        energyBudgetInkWh: z.float32().min(0).exactOptional(),
        timeBudgetInSec: z.float32().min(0).exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.boolean().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z.int().default(0).exactOptional(),
        vehicleWeight: z.int().default(0).exactOptional(),
        vehicleAxleWeight: z.int().default(0).exactOptional(),
        vehicleLength: z.float32().default(0).exactOptional(),
        vehicleWidth: z.float32().default(0).exactOptional(),
        vehicleHeight: z.float32().default(0).exactOptional(),
        vehicleCommercial: z.boolean().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z.float32().exactOptional(),
        auxiliaryPowerInLitersPerHour: z.float32().exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z.float32().exactOptional(),
        accelerationEfficiency: z.float32().exactOptional(),
        decelerationEfficiency: z.float32().exactOptional(),
        uphillEfficiency: z.float32().exactOptional(),
        downhillEfficiency: z.float32().exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        origin: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        fuelBudgetInLiters: z.float32().min(0).exactOptional(),
        energyBudgetInkWh: z.float32().min(0).exactOptional(),
        timeBudgetInSec: z.float32().min(0).exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.boolean().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z.int().default(0).exactOptional(),
        vehicleWeight: z.int().default(0).exactOptional(),
        vehicleAxleWeight: z.int().default(0).exactOptional(),
        vehicleLength: z.float32().default(0).exactOptional(),
        vehicleWidth: z.float32().default(0).exactOptional(),
        vehicleHeight: z.float32().default(0).exactOptional(),
        vehicleCommercial: z.boolean().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z.float32().exactOptional(),
        auxiliaryPowerInLitersPerHour: z.float32().exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z.float32().exactOptional(),
        accelerationEfficiency: z.float32().exactOptional(),
        decelerationEfficiency: z.float32().exactOptional(),
        uphillEfficiency: z.float32().exactOptional(),
        downhillEfficiency: z.float32().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        locations: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        maxAlternatives: z.int().min(0).max(5).default(0).exactOptional(),
        alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
        minDeviationDistance: z.int().default(0).exactOptional(),
        minDeviationTime: z.int().default(0).exactOptional(),
        instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
        language: z.string().default('en-GB').exactOptional(),
        computeBestOrder: z.boolean().default(false).exactOptional(),
        routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
        computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
        vehicleHeading: z.int().min(0).max(359).exactOptional(),
        sectionType: z.string().default('travelMode').exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.boolean().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z.int().default(0).exactOptional(),
        vehicleWeight: z.int().default(0).exactOptional(),
        vehicleAxleWeight: z.int().default(0).exactOptional(),
        vehicleLength: z.float32().default(0).exactOptional(),
        vehicleWidth: z.float32().default(0).exactOptional(),
        vehicleHeight: z.float32().default(0).exactOptional(),
        vehicleCommercial: z.boolean().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z.float32().exactOptional(),
        auxiliaryPowerInLitersPerHour: z.float32().exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z.float32().exactOptional(),
        accelerationEfficiency: z.float32().exactOptional(),
        decelerationEfficiency: z.float32().exactOptional(),
        uphillEfficiency: z.float32().exactOptional(),
        downhillEfficiency: z.float32().exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(1),
        locations: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
        maxAlternatives: z.int().min(0).max(5).default(0).exactOptional(),
        alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
        minDeviationDistance: z.int().default(0).exactOptional(),
        minDeviationTime: z.int().default(0).exactOptional(),
        instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
        language: z.string().default('en-GB').exactOptional(),
        computeBestOrder: z.boolean().default(false).exactOptional(),
        routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
        computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
        vehicleHeading: z.int().min(0).max(359).exactOptional(),
        sectionType: z.string().default('travelMode').exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.boolean().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z.int().default(0).exactOptional(),
        vehicleWeight: z.int().default(0).exactOptional(),
        vehicleAxleWeight: z.int().default(0).exactOptional(),
        vehicleLength: z.float32().default(0).exactOptional(),
        vehicleWidth: z.float32().default(0).exactOptional(),
        vehicleHeight: z.float32().default(0).exactOptional(),
        vehicleCommercial: z.boolean().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z.float32().exactOptional(),
        auxiliaryPowerInLitersPerHour: z.float32().exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z.float32().exactOptional(),
        accelerationEfficiency: z.float32().exactOptional(),
        decelerationEfficiency: z.float32().exactOptional(),
        uphillEfficiency: z.float32().exactOptional(),
        downhillEfficiency: z.float32().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
