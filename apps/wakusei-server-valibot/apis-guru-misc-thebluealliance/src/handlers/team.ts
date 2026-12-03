import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AwardSchema,
  DistrictListSchema,
  EventSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  MediaSchema,
  TeamEventStatusSchema,
  TeamRobotSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

export const getTeamTeamKey = os
  .route({
    method: 'GET',
    path: '/team/{team_key}',
    tags: ['team'],
    description: 'Gets a `Team` object for the team referenced by the given key.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyAwards = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/awards',
    tags: ['team'],
    description: 'Gets a list of awards the given team has won.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.array(AwardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyAwardsYear = os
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
  .output(v.array(AwardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyDistricts = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/districts',
    tags: ['team', 'district'],
    description:
      'Gets an array of districts representing each year the team was in a district. Will return an empty array if the team was never in a district.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.array(DistrictListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventEventKeyAwards = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/event/{event_key}/awards',
    tags: ['team', 'event'],
    description: 'Gets a list of awards the given team won at the given event.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string(), event_key: v.string() }))
  .output(v.array(AwardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventEventKeyMatches = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/event/{event_key}/matches',
    tags: ['team', 'event', 'match'],
    description: 'Gets a list of matches for the given team and event.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string(), event_key: v.string() }))
  .output(v.array(MatchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventEventKeyMatchesKeys = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/event/{event_key}/matches/keys',
    tags: ['team', 'event', 'match'],
    description: 'Gets a list of match keys for matches for the given team and event.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string(), event_key: v.string() }))
  .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventEventKeyMatchesSimple = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/event/{event_key}/matches/simple',
    tags: ['team', 'event', 'match'],
    description: 'Gets a short-form list of matches for the given team and event.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string(), event_key: v.string() }))
  .output(v.array(MatchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventEventKeyStatus = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/event/{event_key}/status',
    tags: ['team', 'event'],
    description: 'Gets the competition rank and status of the team at the given event.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string(), event_key: v.string() }))
  .output(TeamEventStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEvents = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/events',
    tags: ['team', 'event'],
    description: 'Gets a list of all events this team has competed at.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventsKeys = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/events/keys',
    tags: ['team', 'event'],
    description: 'Gets a list of the event keys for all events this team has competed at.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventsSimple = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/events/simple',
    tags: ['team', 'event'],
    description: 'Gets a short-form list of all events this team has competed at.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.array(EventSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventsYear = os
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
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventsYearKeys = os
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
  .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventsYearSimple = os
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
  .output(v.array(EventSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyEventsYearStatuses = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyMatchesYear = os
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
  .output(v.array(MatchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyMatchesYearKeys = os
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
  .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyMatchesYearSimple = os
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
  .output(v.array(MatchSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyMediaTagMediaTag = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/media/tag/{media_tag}',
    tags: ['team'],
    description: 'Gets a list of Media (videos / pictures) for the given team and tag.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string(), media_tag: v.string() }))
  .output(v.array(MediaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyMediaTagMediaTagYear = os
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
  .output(v.array(MediaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyMediaYear = os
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
  .output(v.array(MediaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyRobots = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/robots',
    tags: ['team'],
    description:
      'Gets a list of year and robot name pairs for each year that a robot name was provided. Will return an empty array if the team has never named a robot.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.array(TeamRobotSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeySimple = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/simple',
    tags: ['team'],
    description: 'Gets a `Team_Simple` object for the team referenced by the given key.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(TeamSimpleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeySocialMedia = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/social_media',
    tags: ['team'],
    description: 'Gets a list of Media (social media) for the given team.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.array(MediaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamTeamKeyYearsParticipated = os
  .route({
    method: 'GET',
    path: '/team/{team_key}/years_participated',
    tags: ['team'],
    description: 'Gets a list of years in which the team participated in at least one competition.',
    successDescription: 'Successful response',
  })
  .input(v.object({ team_key: v.string() }))
  .output(v.array(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
