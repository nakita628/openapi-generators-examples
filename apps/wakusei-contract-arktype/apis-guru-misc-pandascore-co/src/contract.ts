import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AdditionIncidentsSchema,
  BracketsSchema,
  ChangeIncidentsSchema,
  DeletionIncidentsSchema,
  FilterOverBracketsSchema,
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverShortVideogameVersionsSchema,
  FilterOverTeamsSchema,
  IncidentModifiedAtSchema,
  IncidentsSchema,
  LeagueIDOrSlugSchema,
  LeagueSchema,
  LeaguesSchema,
  LivesSchema,
  MatchIDOrSlugSchema,
  MatchOpponentsObjectSchema,
  MatchSchema,
  MatchesSchema,
  PlayerIDOrSlugSchema,
  PlayerSchema,
  PlayersSchema,
  RangeOverBracketsSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverShortVideogameVersionsSchema,
  RangeOverTeamsSchema,
  SearchOverBracketsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverShortVideogameVersionsSchema,
  SearchOverTeamsSchema,
  SerieIDOrSlugSchema,
  SerieSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  ShortVideogameVersionsSchema,
  SortOverBracketsSchema,
  SortOverLeaguesSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverShortVideogameVersionsSchema,
  SortOverTeamsSchema,
  StandingsSchema,
  TeamIDOrSlugSchema,
  TeamSchema,
  TeamsSchema,
  TournamentIDOrSlugSchema,
  TournamentRostersSchema,
  TournamentSchema,
  TypeOverAdditionIncidentsSchema,
  TypeOverChangeIncidentsSchema,
  TypeOverDeletionIncidentsSchema,
  TypeOverIncidentsSchema,
  VideogameIDOrSlugSchema,
  VideogameOverAdditionIncidentsSchema,
  VideogameOverChangeIncidentsSchema,
  VideogameOverDeletionIncidentsSchema,
  VideogameOverIncidentsSchema,
  VideogameSchema,
  VideogamesSchema,
} from './components'

export const contract = {
  getAdditions: oc
    .route({
      method: 'GET',
      path: '/additions',
      tags: ['Incidents'],
      summary: 'List additions',
      description: 'Get the latest additions.\n\nThis endpoint only shows unchanged objects.',
      successDescription: 'A list of created entities',
    })
    .input(
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'type?': TypeOverAdditionIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverAdditionIncidentsSchema,
      }),
    )
    .output(AdditionIncidentsSchema),
  getChanges: oc
    .route({
      method: 'GET',
      path: '/changes',
      tags: ['Incidents'],
      summary: 'List changes',
      description:
        'Get the latest updates.\n\nThis endpoint only provides the latest change for an object. It does not keep track of previous changes.',
      successDescription: 'A list of changed entities',
    })
    .input(
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'type?': TypeOverChangeIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverChangeIncidentsSchema,
      }),
    )
    .output(ChangeIncidentsSchema),
  getDeletions: oc
    .route({
      method: 'GET',
      path: '/deletions',
      tags: ['Incidents'],
      summary: 'List deletions',
      description: 'Get the latest deleted documents',
      successDescription: 'A list of deleted entities',
    })
    .input(
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'type?': TypeOverDeletionIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverDeletionIncidentsSchema,
      }),
    )
    .output(DeletionIncidentsSchema),
  getIncidents: oc
    .route({
      method: 'GET',
      path: '/incidents',
      tags: ['Incidents'],
      summary: 'List changes, additions and deletions',
      description:
        ' Get the latest updates and additions.\n\nThis endpoint only provides the latest incident for an object. It does not keep track of previous incidents.',
      successDescription: 'A list of created or updated entities',
    })
    .input(
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'type?': TypeOverIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverIncidentsSchema,
      }),
    )
    .output(IncidentsSchema),
  getLeagues: oc
    .route({
      method: 'GET',
      path: '/leagues',
      tags: ['Leagues'],
      summary: 'List leagues',
      description: 'List leagues',
      successDescription: 'A list of leagues',
    })
    .input(
      type({
        'search?': SearchOverLeaguesSchema,
        'sort?': SortOverLeaguesSchema,
        'range?': RangeOverLeaguesSchema,
        'filter?': FilterOverLeaguesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(LeaguesSchema),
  getLeaguesLeagueIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/leagues/{league_id_or_slug}',
      tags: ['Leagues'],
      summary: 'Get a league',
      description: 'Get a single league by ID or by slug',
      successDescription: 'A league',
    })
    .input(type({ league_id_or_slug: LeagueIDOrSlugSchema }))
    .output(LeagueSchema),
  getLeaguesLeagueIdOrSlugMatches: oc
    .route({
      method: 'GET',
      path: '/leagues/{league_id_or_slug}/matches',
      tags: ['Leagues'],
      summary: 'Get matches for a league',
      description: 'List matches of the given league',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getLeaguesLeagueIdOrSlugMatchesPast: oc
    .route({
      method: 'GET',
      path: '/leagues/{league_id_or_slug}/matches/past',
      tags: ['Leagues'],
      summary: 'Get past matches for league',
      description: 'List past matches for the given league',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getLeaguesLeagueIdOrSlugMatchesRunning: oc
    .route({
      method: 'GET',
      path: '/leagues/{league_id_or_slug}/matches/running',
      tags: ['Leagues'],
      summary: 'Get running matches for league',
      description: 'List currently running matches for the given league',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getLeaguesLeagueIdOrSlugMatchesUpcoming: oc
    .route({
      method: 'GET',
      path: '/leagues/{league_id_or_slug}/matches/upcoming',
      tags: ['Leagues'],
      summary: 'Get upcoming matches for league',
      description: 'List upcoming matches for the given league',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getLeaguesLeagueIdOrSlugSeries: oc
    .route({
      method: 'GET',
      path: '/leagues/{league_id_or_slug}/series',
      tags: ['Leagues'],
      summary: 'List series of a league',
      description: 'List series for the given league',
      successDescription: 'A list of series',
    })
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(SeriesSchema),
  getLeaguesLeagueIdOrSlugTournaments: oc
    .route({
      method: 'GET',
      path: '/leagues/{league_id_or_slug}/tournaments',
      tags: ['Leagues'],
      summary: 'Get tournaments for a league',
      description: 'List tournaments of the given league',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getLives: oc
    .route({
      method: 'GET',
      path: '/lives',
      tags: ['Matches', 'Lives'],
      summary: 'List lives matches',
      description:
        'List currently running live matches, available from pandascore with live websocket data.',
      successDescription: 'A list of games being played or about to be played',
    })
    .input(
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(LivesSchema),
  getMatches: oc
    .route({
      method: 'GET',
      path: '/matches',
      tags: ['Matches'],
      summary: 'List matches',
      description: 'List matches',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getMatchesPast: oc
    .route({
      method: 'GET',
      path: '/matches/past',
      tags: ['Matches'],
      summary: 'Get past matches',
      description: 'List past matches',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getMatchesRunning: oc
    .route({
      method: 'GET',
      path: '/matches/running',
      tags: ['Matches'],
      summary: 'Get running matches',
      description: 'List currently running matches',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getMatchesUpcoming: oc
    .route({
      method: 'GET',
      path: '/matches/upcoming',
      tags: ['Matches'],
      summary: 'Get upcoming matches',
      description: 'List upcoming matches',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getMatchesMatchIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/matches/{match_id_or_slug}',
      tags: ['Matches'],
      summary: 'Get a match',
      description: 'Get a single match by ID or by slug',
      successDescription: 'A match of any e-sport',
    })
    .input(type({ match_id_or_slug: MatchIDOrSlugSchema }))
    .output(MatchSchema),
  getMatchesMatchIdOrSlugOpponents: oc
    .route({
      method: 'GET',
      path: '/matches/{match_id_or_slug}/opponents',
      tags: ['Matches'],
      summary: "Get match's opponents",
      description: 'List opponents (player or teams) for the given match',
      successDescription: "The match's opponents",
    })
    .input(type({ match_id_or_slug: MatchIDOrSlugSchema }))
    .output(MatchOpponentsObjectSchema),
  getPlayers: oc
    .route({
      method: 'GET',
      path: '/players',
      tags: ['Players'],
      summary: 'List players',
      description: 'List players',
      successDescription: 'A list of players',
    })
    .input(
      type({
        'filter?': FilterOverPlayersSchema,
        'search?': SearchOverPlayersSchema,
        'sort?': SortOverPlayersSchema,
        'range?': RangeOverPlayersSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(PlayersSchema),
  getPlayersPlayerIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/players/{player_id_or_slug}',
      tags: ['Players'],
      summary: 'Get a player',
      description: 'Get a single player by ID or by slug',
      successDescription: 'A player',
    })
    .input(type({ player_id_or_slug: PlayerIDOrSlugSchema }))
    .output(PlayerSchema),
  getPlayersPlayerIdOrSlugMatches: oc
    .route({
      method: 'GET',
      path: '/players/{player_id_or_slug}/matches',
      tags: ['Players'],
      summary: 'Get matches for a player',
      description:
        'List matches for the given player. Only matches with detailed stats. Available with the plan _Historical data_.',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        player_id_or_slug: PlayerIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['Series'],
      summary: 'List series',
      description: 'List series',
      successDescription: 'A list of series',
    })
    .input(
      type({
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(SeriesSchema),
  getSeriesPast: oc
    .route({
      method: 'GET',
      path: '/series/past',
      tags: ['Series'],
      summary: 'Get past series',
      description: 'List past series',
      successDescription: 'A list of series',
    })
    .input(
      type({
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(SeriesSchema),
  getSeriesRunning: oc
    .route({
      method: 'GET',
      path: '/series/running',
      tags: ['Series'],
      summary: 'Get running series',
      description: 'List currently running series',
      successDescription: 'A list of series',
    })
    .input(
      type({
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(SeriesSchema),
  getSeriesUpcoming: oc
    .route({
      method: 'GET',
      path: '/series/upcoming',
      tags: ['Series'],
      summary: 'Get upcoming series',
      description: 'List upcoming series',
      successDescription: 'A list of series',
    })
    .input(
      type({
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(SeriesSchema),
  getSeriesSerieIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/series/{serie_id_or_slug}',
      tags: ['Series'],
      summary: 'Get a serie',
      description: 'Get a single serie by ID or by slug',
      successDescription: 'A serie',
    })
    .input(type({ serie_id_or_slug: SerieIDOrSlugSchema }))
    .output(SerieSchema),
  getSeriesSerieIdOrSlugMatches: oc
    .route({
      method: 'GET',
      path: '/series/{serie_id_or_slug}/matches',
      tags: ['Series'],
      summary: 'Get matches for a serie',
      description: 'List matches of the given serie',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getSeriesSerieIdOrSlugMatchesPast: oc
    .route({
      method: 'GET',
      path: '/series/{serie_id_or_slug}/matches/past',
      tags: ['Series'],
      summary: 'Get past matches for serie',
      description: 'List past matches for the given serie',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getSeriesSerieIdOrSlugMatchesRunning: oc
    .route({
      method: 'GET',
      path: '/series/{serie_id_or_slug}/matches/running',
      tags: ['Series'],
      summary: 'Get running matches for serie',
      description: 'List currently running matches for the given serie',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getSeriesSerieIdOrSlugMatchesUpcoming: oc
    .route({
      method: 'GET',
      path: '/series/{serie_id_or_slug}/matches/upcoming',
      tags: ['Series'],
      summary: 'Get upcoming matches for serie',
      description: 'List upcoming matches for the given serie',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getSeriesSerieIdOrSlugPlayers: oc
    .route({
      method: 'GET',
      path: '/series/{serie_id_or_slug}/players',
      tags: ['Series'],
      summary: 'Get players for a serie',
      description: 'List players for the given serie',
      successDescription: 'A list of players',
    })
    .input(
      type({
        serie_id_or_slug: type('string'),
        'filter?': FilterOverPlayersSchema,
        'search?': SearchOverPlayersSchema,
        'sort?': SortOverPlayersSchema,
        'range?': RangeOverPlayersSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(PlayersSchema),
  getSeriesSerieIdOrSlugTournaments: oc
    .route({
      method: 'GET',
      path: '/series/{serie_id_or_slug}/tournaments',
      tags: ['Series'],
      summary: 'Get tournaments for a serie',
      description: 'List tournaments of the given serie',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['Teams'],
      summary: 'List teams',
      description: 'List teams',
      successDescription: 'A list of teams',
    })
    .input(
      type({
        'filter?': FilterOverTeamsSchema,
        'search?': SearchOverTeamsSchema,
        'sort?': SortOverTeamsSchema,
        'range?': RangeOverTeamsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(TeamsSchema),
  getTeamsTeamIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/teams/{team_id_or_slug}',
      tags: ['Teams'],
      summary: 'Get a team',
      description: 'Get a single team by ID or by slug',
      successDescription: 'A team',
    })
    .input(type({ team_id_or_slug: TeamIDOrSlugSchema }))
    .output(TeamSchema),
  getTeamsTeamIdOrSlugLeagues: oc
    .route({
      method: 'GET',
      path: '/teams/{team_id_or_slug}/leagues',
      tags: ['Teams'],
      summary: 'Get leagues for a team',
      description: 'List leagues in which the given team was part of',
      successDescription: 'A list of leagues',
    })
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
        'search?': SearchOverLeaguesSchema,
        'sort?': SortOverLeaguesSchema,
        'range?': RangeOverLeaguesSchema,
        'filter?': FilterOverLeaguesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(LeaguesSchema),
  getTeamsTeamIdOrSlugMatches: oc
    .route({
      method: 'GET',
      path: '/teams/{team_id_or_slug}/matches',
      tags: ['Teams'],
      summary: 'Get matches for team',
      description: 'List matches for the given team',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getTeamsTeamIdOrSlugSeries: oc
    .route({
      method: 'GET',
      path: '/teams/{team_id_or_slug}/series',
      tags: ['Teams'],
      summary: 'Get series for a team',
      description: 'List series in which the given team was part of',
      successDescription: 'A list of series',
    })
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(SeriesSchema),
  getTeamsTeamIdOrSlugTournaments: oc
    .route({
      method: 'GET',
      path: '/teams/{team_id_or_slug}/tournaments',
      tags: ['Teams'],
      summary: 'Get tournaments for a team',
      description: 'List tournaments in which the given team was part of',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getTournaments: oc
    .route({
      method: 'GET',
      path: '/tournaments',
      tags: ['Tournaments'],
      summary: 'List tournaments',
      description: 'List tournaments',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getTournamentsPast: oc
    .route({
      method: 'GET',
      path: '/tournaments/past',
      tags: ['Tournaments'],
      summary: 'Get past tournaments',
      description: 'List past tournaments',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getTournamentsRunning: oc
    .route({
      method: 'GET',
      path: '/tournaments/running',
      tags: ['Tournaments'],
      summary: 'Get running tournaments',
      description: 'List currently running tournaments',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getTournamentsUpcoming: oc
    .route({
      method: 'GET',
      path: '/tournaments/upcoming',
      tags: ['Tournaments'],
      summary: 'Get upcoming tournaments',
      description: 'List upcoming tournaments',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getTournamentsTournamentIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/tournaments/{tournament_id_or_slug}',
      tags: ['Tournaments'],
      summary: 'Get a tournament',
      description: 'Get a single tournament by ID or by slug',
      successDescription: 'A detailed tournament',
    })
    .input(type({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentSchema),
  getTournamentsTournamentIdOrSlugBrackets: oc
    .route({
      method: 'GET',
      path: '/tournaments/{tournament_id_or_slug}/brackets',
      tags: ['Tournaments'],
      summary: "Get a tournament's brackets",
      description: 'Get the brackets of the given tournament',
      successDescription: 'A tree of games played during a tournament',
    })
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        'filter?': FilterOverBracketsSchema,
        'range?': RangeOverBracketsSchema,
        'sort?': SortOverBracketsSchema,
        'search?': SearchOverBracketsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(BracketsSchema),
  getTournamentsTournamentIdOrSlugMatches: oc
    .route({
      method: 'GET',
      path: '/tournaments/{tournament_id_or_slug}/matches',
      tags: ['Tournaments'],
      summary: 'Get matches for tournament',
      description: 'List matches for the given tournament',
      successDescription: 'A list of matches of any e-sport',
    })
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(MatchesSchema),
  getTournamentsTournamentIdOrSlugPlayers: oc
    .route({
      method: 'GET',
      path: '/tournaments/{tournament_id_or_slug}/players',
      tags: ['Tournaments'],
      summary: 'Get players for a tournament',
      description: 'List players for the given tournament',
      successDescription: 'A list of players',
    })
    .input(
      type({
        tournament_id_or_slug: type('string'),
        'filter?': FilterOverPlayersSchema,
        'search?': SearchOverPlayersSchema,
        'sort?': SortOverPlayersSchema,
        'range?': RangeOverPlayersSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(PlayersSchema),
  getTournamentsTournamentIdOrSlugRosters: oc
    .route({
      method: 'GET',
      path: '/tournaments/{tournament_id_or_slug}/rosters',
      tags: ['Tournaments'],
      summary: 'Get rosters for a tournament',
      description: 'List participants (player or team) for a given tournament.',
      successDescription: 'Tournament rosters (team or player)',
    })
    .input(type({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentRostersSchema),
  getTournamentsTournamentIdOrSlugStandings: oc
    .route({
      method: 'GET',
      path: '/tournaments/{tournament_id_or_slug}/standings',
      tags: ['Tournaments'],
      summary: 'Get tournament standings',
      description: 'Get the current standings for a given tournament',
      successDescription: 'Ranking of teams in a tournament',
    })
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(StandingsSchema),
  getTournamentsTournamentIdOrSlugTeams: oc
    .route({
      method: 'GET',
      path: '/tournaments/{tournament_id_or_slug}/teams',
      tags: ['tournaments'],
      summary: 'Get teams for a tournament',
      description: 'List teams for the given tournament',
      successDescription: 'A list of teams',
    })
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        'filter?': FilterOverTeamsSchema,
        'search?': SearchOverTeamsSchema,
        'sort?': SortOverTeamsSchema,
        'range?': RangeOverTeamsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(TeamsSchema),
  getVideogames: oc
    .route({
      method: 'GET',
      path: '/videogames',
      tags: ['Videogames'],
      summary: 'List videogames',
      description: 'List videogames',
      successDescription: 'A list of videogames',
    })
    .input(
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(VideogamesSchema),
  getVideogamesVideogameIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/videogames/{videogame_id_or_slug}',
      tags: ['Videogames'],
      summary: 'Get a videogame',
      description: 'Get a single videogame by ID or by slug',
      successDescription: 'A videogame',
    })
    .input(type({ videogame_id_or_slug: VideogameIDOrSlugSchema }))
    .output(VideogameSchema),
  getVideogamesVideogameIdOrSlugLeagues: oc
    .route({
      method: 'GET',
      path: '/videogames/{videogame_id_or_slug}/leagues',
      tags: ['Videogames'],
      successDescription: 'A list of leagues',
    })
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'search?': SearchOverLeaguesSchema,
        'sort?': SortOverLeaguesSchema,
        'range?': RangeOverLeaguesSchema,
        'filter?': FilterOverLeaguesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(LeaguesSchema),
  getVideogamesVideogameIdOrSlugSeries: oc
    .route({
      method: 'GET',
      path: '/videogames/{videogame_id_or_slug}/series',
      tags: ['Videogames'],
      summary: 'List series for a videogame',
      description: 'List series for the given videogame',
      successDescription: 'A list of series',
    })
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(SeriesSchema),
  getVideogamesVideogameIdOrSlugTournaments: oc
    .route({
      method: 'GET',
      path: '/videogames/{videogame_id_or_slug}/tournaments',
      tags: ['Videogames'],
      summary: 'Get tournaments for a videogame',
      description: 'List tournaments of the given videogame',
      successDescription: 'A list of tournaments',
    })
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'filter?': FilterOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortTournamentsSchema),
  getVideogamesVideogameIdOrSlugVersions: oc
    .route({
      method: 'GET',
      path: '/videogames/{videogame_id_or_slug}/versions',
      tags: ['Videogames'],
      summary: 'List videogame versions',
      description: 'List available versions for a given videogame',
      successDescription: "A list of a videogame's versions",
    })
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'filter?': FilterOverShortVideogameVersionsSchema,
        'range?': RangeOverShortVideogameVersionsSchema,
        'sort?': SortOverShortVideogameVersionsSchema,
        'search?': SearchOverShortVideogameVersionsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ShortVideogameVersionsSchema),
}
