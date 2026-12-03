import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesModeSchema,
} from '../components'

const t = initTRPC.create()

export const JourneyRouter = t.router({
  getJourneyJourneyResultsFromToTo: t.procedure
    .input(
      z.object({
        from: z.string(),
        to: z.string(),
        via: z.string().exactOptional(),
        nationalSearch: z.boolean().exactOptional(),
        date: z.string().exactOptional(),
        time: z.string().exactOptional(),
        timeIs: z.enum(['Arriving', 'Departing']).exactOptional(),
        journeyPreference: z
          .enum(['LeastInterchange', 'LeastTime', 'LeastWalking'])
          .exactOptional(),
        mode: z.array(z.string()).exactOptional(),
        accessibilityPreference: z
          .array(
            z.enum([
              'NoRequirements',
              'NoSolidStairs',
              'NoEscalators',
              'NoElevators',
              'StepFreeToVehicle',
              'StepFreeToPlatform',
            ]),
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
        bikeProficiency: z.array(z.enum(['Easy', 'Moderate', 'Fast'])).exactOptional(),
        alternativeCycle: z.boolean().exactOptional(),
        alternativeWalking: z.boolean().exactOptional(),
        applyHtmlMarkup: z.boolean().exactOptional(),
        useMultiModalCall: z.boolean().exactOptional(),
        walkingOptimization: z.boolean().exactOptional(),
        taxiOnlyTrip: z.boolean().exactOptional(),
        routeBetweenEntrances: z.boolean().exactOptional(),
        useRealTimeLiveArrivals: z.boolean().exactOptional(),
        calcOneDirection: z.boolean().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJourneyMetaModes: t.procedure
    .output(z.array(TflApiPresentationEntitiesModeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
