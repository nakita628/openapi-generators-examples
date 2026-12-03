import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  APIStatusSchema,
  AwardSchema,
  DistrictListSchema,
  DistrictRankingSchema,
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
  MediaSchema,
  TeamEventStatusSchema,
  TeamRobotSchema,
  TeamSchema,
  TeamSimpleSchema,
  ZebraSchema,
} from './components'

export const contract = {
  getDistrictDistrictKeyEvents: oc
    .route({
      method: 'GET',
      path: '/district/{district_key}/events',
      tags: ['district', 'event', 'list'],
      description: 'Gets a list of events in the given district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ district_key: v.string() }))
    .output(v.array(EventSchema)),
  getDistrictDistrictKeyEventsKeys: oc
    .route({
      method: 'GET',
      path: '/district/{district_key}/events/keys',
      tags: ['district', 'event', 'list'],
      description: 'Gets a list of event keys for events in the given district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ district_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys'))),
  getDistrictDistrictKeyEventsSimple: oc
    .route({
      method: 'GET',
      path: '/district/{district_key}/events/simple',
      tags: ['district', 'event', 'list'],
      description: 'Gets a short-form list of events in the given district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ district_key: v.string() }))
    .output(v.array(EventSimpleSchema)),
  getDistrictDistrictKeyRankings: oc
    .route({
      method: 'GET',
      path: '/district/{district_key}/rankings',
      tags: ['district', 'team', 'list'],
      description: 'Gets a list of team district rankings for the given district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ district_key: v.string() }))
    .output(v.array(DistrictRankingSchema)),
  getDistrictDistrictKeyTeams: oc
    .route({
      method: 'GET',
      path: '/district/{district_key}/teams',
      tags: ['district', 'team', 'list'],
      description: 'Gets a list of `Team` objects that competed in events in the given district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ district_key: v.string() }))
    .output(v.array(TeamSchema)),
  getDistrictDistrictKeyTeamsKeys: oc
    .route({
      method: 'GET',
      path: '/district/{district_key}/teams/keys',
      tags: ['district', 'team', 'list'],
      description: 'Gets a list of `Team` objects that competed in events in the given district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ district_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys'))),
  getDistrictDistrictKeyTeamsSimple: oc
    .route({
      method: 'GET',
      path: '/district/{district_key}/teams/simple',
      tags: ['district', 'team', 'list'],
      description:
        'Gets a short-form list of `Team` objects that competed in events in the given district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ district_key: v.string() }))
    .output(v.array(TeamSimpleSchema)),
  getDistrictsYear: oc
    .route({
      method: 'GET',
      path: '/districts/{year}',
      tags: ['district'],
      description:
        'Gets a list of districts and their corresponding district key, for the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(DistrictListSchema)),
  getEventEventKey: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}',
      tags: ['event'],
      description: 'Gets an Event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(EventSchema),
  getEventEventKeyAlliances: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/alliances',
      tags: ['event'],
      description: 'Gets a list of Elimination Alliances for the given Event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.array(EliminationAllianceSchema)),
  getEventEventKeyAwards: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/awards',
      tags: ['event'],
      description: 'Gets a list of awards from the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.array(AwardSchema)),
  getEventEventKeyDistrictPoints: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/district_points',
      tags: ['event', 'district'],
      description: 'Gets a list of team rankings for the Event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(EventDistrictPointsSchema),
  getEventEventKeyInsights: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/insights',
      tags: ['event'],
      description: 'Gets a set of Event-specific insights for the given Event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(EventInsightsSchema),
  getEventEventKeyMatches: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/matches',
      tags: ['event', 'match'],
      description: 'Gets a list of matches for the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.array(MatchSchema)),
  getEventEventKeyMatchesKeys: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/matches/keys',
      tags: ['event', 'match'],
      description: 'Gets a list of match keys for the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys'))),
  getEventEventKeyMatchesSimple: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/matches/simple',
      tags: ['event', 'match'],
      description: 'Gets a short-form list of matches for the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.array(MatchSimpleSchema)),
  getEventEventKeyMatchesTimeseries: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/matches/timeseries',
      tags: ['event', 'match'],
      description:
        'Gets an array of Match Keys for the given event key that have timeseries data. Returns an empty array if no matches have timeseries data.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This endpoint and corresponding data models are under *active development* and may change at any time, including in breaking ways.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.array(v.pipe(v.string(), v.description('Match Key')))),
  getEventEventKeyOprs: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/oprs',
      tags: ['event'],
      description: 'Gets a set of Event OPRs (including OPR, DPR, and CCWM) for the given Event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(EventOPRsSchema),
  getEventEventKeyPredictions: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/predictions',
      tags: ['event'],
      description:
        'Gets information on TBA-generated predictions for the given Event. Contains year-specific information. *WARNING* This endpoint is currently under development and may change at any time.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(EventPredictionsSchema),
  getEventEventKeyRankings: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/rankings',
      tags: ['event'],
      description: 'Gets a list of team rankings for the Event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(EventRankingSchema),
  getEventEventKeySimple: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/simple',
      tags: ['event'],
      description: 'Gets a short-form Event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(EventSimpleSchema),
  getEventEventKeyTeams: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/teams',
      tags: ['event', 'team', 'list'],
      description: 'Gets a list of `Team` objects that competed in the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.array(TeamSchema)),
  getEventEventKeyTeamsKeys: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/teams/keys',
      tags: ['event', 'team', 'list'],
      description: 'Gets a list of `Team` keys that competed in the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys'))),
  getEventEventKeyTeamsSimple: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/teams/simple',
      tags: ['event', 'team', 'list'],
      description: 'Gets a short-form list of `Team` objects that competed in the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(v.array(TeamSimpleSchema)),
  getEventEventKeyTeamsStatuses: oc
    .route({
      method: 'GET',
      path: '/event/{event_key}/teams/statuses',
      tags: ['event', 'team', 'list'],
      description:
        'Gets a key-value list of the event statuses for teams competing at the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ event_key: v.string() }))
    .output(
      v.pipe(
        v.record(v.string(), TeamEventStatusSchema),
        v.description(
          'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
        ),
      ),
    ),
  getEventsYear: oc
    .route({
      method: 'GET',
      path: '/events/{year}',
      tags: ['event', 'list'],
      description: 'Gets a list of events in the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(EventSchema)),
  getEventsYearKeys: oc
    .route({
      method: 'GET',
      path: '/events/{year}/keys',
      tags: ['event', 'list'],
      description: 'Gets a list of event keys in the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys'))),
  getEventsYearSimple: oc
    .route({
      method: 'GET',
      path: '/events/{year}/simple',
      tags: ['event', 'list'],
      description: 'Gets a short-form list of events in the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(EventSimpleSchema)),
  getMatchMatchKey: oc
    .route({
      method: 'GET',
      path: '/match/{match_key}',
      tags: ['match'],
      description: 'Gets a `Match` object for the given match key.',
      successDescription: 'Successful response',
    })
    .input(v.object({ match_key: v.string() }))
    .output(MatchSchema),
  getMatchMatchKeySimple: oc
    .route({
      method: 'GET',
      path: '/match/{match_key}/simple',
      tags: ['match'],
      description: 'Gets a short-form `Match` object for the given match key.',
      successDescription: 'Successful response',
    })
    .input(v.object({ match_key: v.string() }))
    .output(MatchSimpleSchema),
  getMatchMatchKeyTimeseries: oc
    .route({
      method: 'GET',
      path: '/match/{match_key}/timeseries',
      tags: ['match'],
      description:
        'Gets an array of game-specific Match Timeseries objects for the given match key or an empty array if not available.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This endpoint and corresponding data models are under *active development* and may change at any time, including in breaking ways.',
      successDescription: 'Successful response',
    })
    .input(v.object({ match_key: v.string() }))
    .output(v.array(v.partial(v.object({})))),
  getMatchMatchKeyZebraMotionworks: oc
    .route({
      method: 'GET',
      path: '/match/{match_key}/zebra_motionworks',
      tags: ['match'],
      description: 'Gets Zebra MotionWorks data for a Match for the given match key.',
      successDescription: 'Successful response',
    })
    .input(v.object({ match_key: v.string() }))
    .output(ZebraSchema),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['TBA'],
      description: 'Returns API status, and TBA status information.',
      successDescription: 'Successful response',
    })
    .output(APIStatusSchema),
  getTeamTeamKey: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}',
      tags: ['team'],
      description: 'Gets a `Team` object for the team referenced by the given key.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(TeamSchema),
  getTeamTeamKeyAwards: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/awards',
      tags: ['team'],
      description: 'Gets a list of awards the given team has won.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.array(AwardSchema)),
  getTeamTeamKeyAwardsYear: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/awards/{year}',
      tags: ['team'],
      description: 'Gets a list of awards the given team has won in a given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(AwardSchema)),
  getTeamTeamKeyDistricts: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/districts',
      tags: ['team', 'district'],
      description:
        'Gets an array of districts representing each year the team was in a district. Will return an empty array if the team was never in a district.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.array(DistrictListSchema)),
  getTeamTeamKeyEventEventKeyAwards: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/event/{event_key}/awards',
      tags: ['team', 'event'],
      description: 'Gets a list of awards the given team won at the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.array(AwardSchema)),
  getTeamTeamKeyEventEventKeyMatches: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/event/{event_key}/matches',
      tags: ['team', 'event', 'match'],
      description: 'Gets a list of matches for the given team and event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.array(MatchSchema)),
  getTeamTeamKeyEventEventKeyMatchesKeys: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/event/{event_key}/matches/keys',
      tags: ['team', 'event', 'match'],
      description: 'Gets a list of match keys for matches for the given team and event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys'))),
  getTeamTeamKeyEventEventKeyMatchesSimple: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/event/{event_key}/matches/simple',
      tags: ['team', 'event', 'match'],
      description: 'Gets a short-form list of matches for the given team and event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.array(MatchSchema)),
  getTeamTeamKeyEventEventKeyStatus: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/event/{event_key}/status',
      tags: ['team', 'event'],
      description: 'Gets the competition rank and status of the team at the given event.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(TeamEventStatusSchema),
  getTeamTeamKeyEvents: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/events',
      tags: ['team', 'event'],
      description: 'Gets a list of all events this team has competed at.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.array(EventSchema)),
  getTeamTeamKeyEventsKeys: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/events/keys',
      tags: ['team', 'event'],
      description: 'Gets a list of the event keys for all events this team has competed at.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys'))),
  getTeamTeamKeyEventsSimple: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/events/simple',
      tags: ['team', 'event'],
      description: 'Gets a short-form list of all events this team has competed at.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.array(EventSimpleSchema)),
  getTeamTeamKeyEventsYear: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/events/{year}',
      tags: ['team', 'event'],
      description: 'Gets a list of events this team has competed at in the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(EventSchema)),
  getTeamTeamKeyEventsYearKeys: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/events/{year}/keys',
      tags: ['team', 'event'],
      description:
        'Gets a list of the event keys for events this team has competed at in the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys'))),
  getTeamTeamKeyEventsYearSimple: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/events/{year}/simple',
      tags: ['team', 'event'],
      description: 'Gets a short-form list of events this team has competed at in the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(EventSimpleSchema)),
  getTeamTeamKeyEventsYearStatuses: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/events/{year}/statuses',
      tags: ['list', 'team', 'event'],
      description:
        'Gets a key-value list of the event statuses for events this team has competed at in the given year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.pipe(
        v.record(v.string(), TeamEventStatusSchema),
        v.description(
          'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
        ),
      ),
    ),
  getTeamTeamKeyMatchesYear: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/matches/{year}',
      tags: ['team', 'match'],
      description: 'Gets a list of matches for the given team and year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MatchSchema)),
  getTeamTeamKeyMatchesYearKeys: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/matches/{year}/keys',
      tags: ['team', 'match'],
      description: 'Gets a list of match keys for matches for the given team and year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys'))),
  getTeamTeamKeyMatchesYearSimple: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/matches/{year}/simple',
      tags: ['team', 'match'],
      description: 'Gets a short-form list of matches for the given team and year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MatchSimpleSchema)),
  getTeamTeamKeyMediaTagMediaTag: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/media/tag/{media_tag}',
      tags: ['team'],
      description: 'Gets a list of Media (videos / pictures) for the given team and tag.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string(), media_tag: v.string() }))
    .output(v.array(MediaSchema)),
  getTeamTeamKeyMediaTagMediaTagYear: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/media/tag/{media_tag}/{year}',
      tags: ['team'],
      description: 'Gets a list of Media (videos / pictures) for the given team, tag and year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        media_tag: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MediaSchema)),
  getTeamTeamKeyMediaYear: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/media/{year}',
      tags: ['team'],
      description: 'Gets a list of Media (videos / pictures) for the given team and year.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MediaSchema)),
  getTeamTeamKeyRobots: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/robots',
      tags: ['team'],
      description:
        'Gets a list of year and robot name pairs for each year that a robot name was provided. Will return an empty array if the team has never named a robot.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.array(TeamRobotSchema)),
  getTeamTeamKeySimple: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/simple',
      tags: ['team'],
      description: 'Gets a `Team_Simple` object for the team referenced by the given key.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(TeamSimpleSchema),
  getTeamTeamKeySocialMedia: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/social_media',
      tags: ['team'],
      description: 'Gets a list of Media (social media) for the given team.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.array(MediaSchema)),
  getTeamTeamKeyYearsParticipated: oc
    .route({
      method: 'GET',
      path: '/team/{team_key}/years_participated',
      tags: ['team'],
      description:
        'Gets a list of years in which the team participated in at least one competition.',
      successDescription: 'Successful response',
    })
    .input(v.object({ team_key: v.string() }))
    .output(v.array(v.pipe(v.number(), v.integer()))),
  getTeamsPageNum: oc
    .route({
      method: 'GET',
      path: '/teams/{page_num}',
      tags: ['team', 'list'],
      description: 'Gets a list of `Team` objects, paginated in groups of 500.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        page_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TeamSchema)),
  getTeamsPageNumKeys: oc
    .route({
      method: 'GET',
      path: '/teams/{page_num}/keys',
      tags: ['team', 'list'],
      description:
        'Gets a list of Team keys, paginated in groups of 500. (Note, each page will not have 500 teams, but will include the teams within that range of 500.)',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        page_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(v.string())),
  getTeamsPageNumSimple: oc
    .route({
      method: 'GET',
      path: '/teams/{page_num}/simple',
      tags: ['team', 'list'],
      description: 'Gets a list of short form `Team_Simple` objects, paginated in groups of 500.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        page_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TeamSimpleSchema)),
  getTeamsYearPageNum: oc
    .route({
      method: 'GET',
      path: '/teams/{year}/{page_num}',
      tags: ['team', 'list'],
      description:
        'Gets a list of `Team` objects that competed in the given year, paginated in groups of 500.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TeamSchema)),
  getTeamsYearPageNumKeys: oc
    .route({
      method: 'GET',
      path: '/teams/{year}/{page_num}/keys',
      tags: ['team', 'list'],
      description:
        'Gets a list Team Keys that competed in the given year, paginated in groups of 500.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys'))),
  getTeamsYearPageNumSimple: oc
    .route({
      method: 'GET',
      path: '/teams/{year}/{page_num}/simple',
      tags: ['team', 'list'],
      description:
        'Gets a list of short form `Team_Simple` objects that competed in the given year, paginated in groups of 500.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TeamSimpleSchema)),
}
