import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesModeSchema,
} from '../components'

const t = initTRPC.create()

export const JourneyRouter = t.router({
  getJourneyJourneyResultsFromToTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          via: Schema.optionalKey(Schema.String),
          nationalSearch: Schema.optionalKey(Schema.Boolean),
          date: Schema.optionalKey(Schema.String),
          time: Schema.optionalKey(Schema.String),
          timeIs: Schema.optionalKey(Schema.Literals(['Arriving', 'Departing'])),
          journeyPreference: Schema.optionalKey(
            Schema.Literals(['LeastInterchange', 'LeastTime', 'LeastWalking']),
          ),
          mode: Schema.optionalKey(Schema.Array(Schema.String)),
          accessibilityPreference: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'NoRequirements',
                'NoSolidStairs',
                'NoEscalators',
                'NoElevators',
                'StepFreeToVehicle',
                'StepFreeToPlatform',
              ]),
            ),
          ),
          fromName: Schema.optionalKey(Schema.String),
          toName: Schema.optionalKey(Schema.String),
          viaName: Schema.optionalKey(Schema.String),
          maxTransferMinutes: Schema.optionalKey(Schema.String),
          maxWalkingMinutes: Schema.optionalKey(Schema.String),
          walkingSpeed: Schema.optionalKey(Schema.Literals(['Slow', 'Average', 'Fast'])),
          cyclePreference: Schema.optionalKey(
            Schema.Literals([
              'None',
              'LeaveAtStation',
              'TakeOnTransport',
              'AllTheWay',
              'CycleHire',
            ]),
          ),
          adjustment: Schema.optionalKey(Schema.String),
          bikeProficiency: Schema.optionalKey(
            Schema.Array(Schema.Literals(['Easy', 'Moderate', 'Fast'])),
          ),
          alternativeCycle: Schema.optionalKey(Schema.Boolean),
          alternativeWalking: Schema.optionalKey(Schema.Boolean),
          applyHtmlMarkup: Schema.optionalKey(Schema.Boolean),
          useMultiModalCall: Schema.optionalKey(Schema.Boolean),
          walkingOptimization: Schema.optionalKey(Schema.Boolean),
          taxiOnlyTrip: Schema.optionalKey(Schema.Boolean),
          routeBetweenEntrances: Schema.optionalKey(Schema.Boolean),
          useRealTimeLiveArrivals: Schema.optionalKey(Schema.Boolean),
          calcOneDirection: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJourneyMetaModes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
