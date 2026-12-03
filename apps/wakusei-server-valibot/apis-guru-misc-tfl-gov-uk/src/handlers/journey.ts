import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      from: v.string(),
      to: v.string(),
      via: v.optional(v.string()),
      nationalSearch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      date: v.optional(v.string()),
      time: v.optional(v.string()),
      timeIs: v.optional(v.picklist(['Arriving', 'Departing'])),
      journeyPreference: v.optional(v.picklist(['LeastInterchange', 'LeastTime', 'LeastWalking'])),
      mode: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      accessibilityPreference: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      bikeProficiency: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['Easy', 'Moderate', 'Fast'])),
        ),
      ),
      alternativeCycle: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      alternativeWalking: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      applyHtmlMarkup: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      useMultiModalCall: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      walkingOptimization: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      taxiOnlyTrip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      routeBetweenEntrances: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      useRealTimeLiveArrivals: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      calcOneDirection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .output(v.array(TflApiPresentationEntitiesModeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
