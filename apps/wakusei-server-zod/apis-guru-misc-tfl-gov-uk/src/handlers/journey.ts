import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesModeSchema,
} from '../components'

export const getJourneyJourneyResultsFromToTo = os
  .route({
    method: 'GET',
    path: '/Journey/JourneyResults/{from}/to/{to}',
    tags: ['Journey'],
    summary: 'Perform a Journey Planner search from the parameters specified in simple types',
  })
  .input(
    z.object({
      from: z.string(),
      to: z.string(),
      via: z.string().exactOptional(),
      nationalSearch: z.stringbool().exactOptional(),
      date: z.string().exactOptional(),
      time: z.string().exactOptional(),
      timeIs: z.enum(['Arriving', 'Departing']).exactOptional(),
      journeyPreference: z.enum(['LeastInterchange', 'LeastTime', 'LeastWalking']).exactOptional(),
      mode: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      accessibilityPreference: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'NoRequirements',
              'NoSolidStairs',
              'NoEscalators',
              'NoElevators',
              'StepFreeToVehicle',
              'StepFreeToPlatform',
            ]),
          ),
        )
        .exactOptional(),
      fromName: z.string().exactOptional(),
      toName: z.string().exactOptional(),
      viaName: z.string().exactOptional(),
      maxTransferMinutes: z.string().exactOptional(),
      maxWalkingMinutes: z.string().exactOptional(),
      walkingSpeed: z.enum(['Slow', 'Average', 'Fast']).exactOptional(),
      cyclePreference: z
        .enum(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire'])
        .exactOptional(),
      adjustment: z.string().exactOptional(),
      bikeProficiency: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['Easy', 'Moderate', 'Fast'])),
        )
        .exactOptional(),
      alternativeCycle: z.stringbool().exactOptional(),
      alternativeWalking: z.stringbool().exactOptional(),
      applyHtmlMarkup: z.stringbool().exactOptional(),
      useMultiModalCall: z.stringbool().exactOptional(),
      walkingOptimization: z.stringbool().exactOptional(),
      taxiOnlyTrip: z.stringbool().exactOptional(),
      routeBetweenEntrances: z.stringbool().exactOptional(),
      useRealTimeLiveArrivals: z.stringbool().exactOptional(),
      calcOneDirection: z.stringbool().exactOptional(),
    }),
  )
  .output(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJourneyMetaModes = os
  .route({
    method: 'GET',
    path: '/Journey/Meta/Modes',
    tags: ['Journey'],
    summary: 'Gets a list of all of the available journey planner modes',
  })
  .output(z.array(TflApiPresentationEntitiesModeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
