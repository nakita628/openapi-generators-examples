import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      from: type('string'),
      to: type('string'),
      'via?': type('string'),
      'nationalSearch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date?': type('string'),
      'time?': type('string'),
      'timeIs?': type("'Arriving' | 'Departing'"),
      'journeyPreference?': type("'LeastInterchange' | 'LeastTime' | 'LeastWalking'"),
      'mode?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'accessibilityPreference?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'NoRequirements' | 'NoSolidStairs' | 'NoEscalators' | 'NoElevators' | 'StepFreeToVehicle' | 'StepFreeToPlatform'",
        ).array(),
      ),
      'fromName?': type('string'),
      'toName?': type('string'),
      'viaName?': type('string'),
      'maxTransferMinutes?': type('string'),
      'maxWalkingMinutes?': type('string'),
      'walkingSpeed?': type("'Slow' | 'Average' | 'Fast'"),
      'cyclePreference?': type(
        "'None' | 'LeaveAtStation' | 'TakeOnTransport' | 'AllTheWay' | 'CycleHire'",
      ),
      'adjustment?': type('string'),
      'bikeProficiency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Easy' | 'Moderate' | 'Fast'").array(),
      ),
      'alternativeCycle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'alternativeWalking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'applyHtmlMarkup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useMultiModalCall?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'walkingOptimization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'taxiOnlyTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routeBetweenEntrances?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'useRealTimeLiveArrivals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'calcOneDirection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(type(TflApiPresentationEntitiesModeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
