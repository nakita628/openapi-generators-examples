import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AwardSchema,
  EliminationAllianceSchema,
  EventDistrictPointsSchema,
  EventInsightsSchema,
  EventOPRsSchema,
  EventPredictionsSchema,
  EventRankingSchema,
  EventSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  TeamEventStatusSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

export const getEventEventKey = os
  .route({
    method: 'GET',
    path: '/event/{event_key}',
    tags: ['event'],
    description: 'Gets an Event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyAlliances = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/alliances',
    tags: ['event'],
    description: 'Gets a list of Elimination Alliances for the given Event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type(EliminationAllianceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyAwards = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/awards',
    tags: ['event'],
    description: 'Gets a list of awards from the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type(AwardSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyDistrictPoints = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/district_points',
    tags: ['event', 'district'],
    description: 'Gets a list of team rankings for the Event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(EventDistrictPointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyInsights = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/insights',
    tags: ['event'],
    description: 'Gets a set of Event-specific insights for the given Event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(EventInsightsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyMatches = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/matches',
    tags: ['event', 'match'],
    description: 'Gets a list of matches for the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type(MatchSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyMatchesKeys = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/matches/keys',
    tags: ['event', 'match'],
    description: 'Gets a list of match keys for the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type('string[]').describe('Array of Match Keys'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyMatchesSimple = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/matches/simple',
    tags: ['event', 'match'],
    description: 'Gets a short-form list of matches for the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type(MatchSimpleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyMatchesTimeseries = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/matches/timeseries',
    tags: ['event', 'match'],
    description:
      'Gets an array of Match Keys for the given event key that have timeseries data. Returns an empty array if no matches have timeseries data.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This endpoint and corresponding data models are under *active development* and may change at any time, including in breaking ways.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type(type('string').describe('Match Key')).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyOprs = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/oprs',
    tags: ['event'],
    description: 'Gets a set of Event OPRs (including OPR, DPR, and CCWM) for the given Event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(EventOPRsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyPredictions = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/predictions',
    tags: ['event'],
    description:
      'Gets information on TBA-generated predictions for the given Event. Contains year-specific information. *WARNING* This endpoint is currently under development and may change at any time.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(EventPredictionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyRankings = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/rankings',
    tags: ['event'],
    description: 'Gets a list of team rankings for the Event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(EventRankingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeySimple = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/simple',
    tags: ['event'],
    description: 'Gets a short-form Event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(EventSimpleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyTeams = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/teams',
    tags: ['event', 'team', 'list'],
    description: 'Gets a list of `Team` objects that competed in the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyTeamsKeys = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/teams/keys',
    tags: ['event', 'team', 'list'],
    description: 'Gets a list of `Team` keys that competed in the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type('string[]').describe('Array of Team Keys'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyTeamsSimple = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/teams/simple',
    tags: ['event', 'team', 'list'],
    description: 'Gets a short-form list of `Team` objects that competed in the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(type(TeamSimpleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventKeyTeamsStatuses = os
  .route({
    method: 'GET',
    path: '/event/{event_key}/teams/statuses',
    tags: ['event', 'team', 'list'],
    description:
      'Gets a key-value list of the event statuses for teams competing at the given event.',
    successDescription: 'Successful response',
  })
  .input(type({ event_key: type('string') }))
  .output(
    type({ '[string]': TeamEventStatusSchema }).describe(
      'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
