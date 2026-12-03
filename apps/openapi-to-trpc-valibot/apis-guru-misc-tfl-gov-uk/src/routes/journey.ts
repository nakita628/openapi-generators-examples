import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesModeSchema,
} from '../components'

const t = initTRPC.create()

export const JourneyRouter = t.router({
  getJourneyJourneyResultsFromToTo: t.procedure
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        via: v.optional(v.string()),
        nationalSearch: v.optional(v.boolean()),
        date: v.optional(v.string()),
        time: v.optional(v.string()),
        timeIs: v.optional(v.picklist(['Arriving', 'Departing'])),
        journeyPreference: v.optional(
          v.picklist(['LeastInterchange', 'LeastTime', 'LeastWalking']),
        ),
        mode: v.optional(v.array(v.string())),
        accessibilityPreference: v.optional(
          v.array(
            v.picklist([
              'NoRequirements',
              'NoSolidStairs',
              'NoEscalators',
              'NoElevators',
              'StepFreeToVehicle',
              'StepFreeToPlatform',
            ]),
          ),
        ),
        fromName: v.optional(v.string()),
        toName: v.optional(v.string()),
        viaName: v.optional(v.string()),
        maxTransferMinutes: v.optional(v.string()),
        maxWalkingMinutes: v.optional(v.string()),
        walkingSpeed: v.optional(v.picklist(['Slow', 'Average', 'Fast'])),
        cyclePreference: v.optional(
          v.picklist(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire']),
        ),
        adjustment: v.optional(v.string()),
        bikeProficiency: v.optional(v.array(v.picklist(['Easy', 'Moderate', 'Fast']))),
        alternativeCycle: v.optional(v.boolean()),
        alternativeWalking: v.optional(v.boolean()),
        applyHtmlMarkup: v.optional(v.boolean()),
        useMultiModalCall: v.optional(v.boolean()),
        walkingOptimization: v.optional(v.boolean()),
        taxiOnlyTrip: v.optional(v.boolean()),
        routeBetweenEntrances: v.optional(v.boolean()),
        useRealTimeLiveArrivals: v.optional(v.boolean()),
        calcOneDirection: v.optional(v.boolean()),
      }),
    )
    .output(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJourneyMetaModes: t.procedure
    .output(v.array(TflApiPresentationEntitiesModeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
