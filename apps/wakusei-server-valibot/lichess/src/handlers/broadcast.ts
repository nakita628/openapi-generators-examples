import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BroadcastPlayerEntrySchema,
  BroadcastPlayerEntryWithFideAndGamesSchema,
  BroadcastRoundNewSchema,
  BroadcastRoundSchema,
  BroadcastTeamLeaderboardEntrySchema,
  BroadcastWithRoundsSchema,
  OkSchema,
} from '../components'

export const postBroadcastNew = os
  .route({
    method: 'POST',
    path: '/broadcast/new',
    tags: ['Broadcasts'],
    summary: 'Create a broadcast tournament',
    description:
      'Create a new broadcast tournament to relay external games.\nThis endpoint accepts the same form data as the [web form](https://lichess.org/broadcast/new).\n',
    successDescription: 'The broadcast tournament was successfully created.',
  })
  .output(BroadcastWithRoundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBroadcastBroadcastTournamentIdPlayers = os
  .route({
    method: 'GET',
    path: '/broadcast/{broadcastTournamentId}/players',
    tags: ['Broadcasts'],
    summary: 'Get players of a broadcast',
    description: 'Get the list of players of a broadcast tournament, if available.\n',
    successDescription: 'The broadcast players',
  })
  .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
  .output(v.array(BroadcastPlayerEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBroadcastBroadcastTournamentIdPlayersPlayerId = os
  .route({
    method: 'GET',
    path: '/broadcast/{broadcastTournamentId}/players/{playerId}',
    tags: ['Broadcasts'],
    summary: 'Get a player of a broadcast',
    description:
      'Get the details of a specific player and their games from a broadcast tournament.\n',
    successDescription: 'The broadcast player',
  })
  .input(
    v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)), playerId: v.string() }),
  )
  .output(BroadcastPlayerEntryWithFideAndGamesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBroadcastBroadcastTournamentIdTeamsStandings = os
  .route({
    method: 'GET',
    path: '/broadcast/{broadcastTournamentId}/teams/standings',
    tags: ['Broadcasts'],
    summary: 'Get the team leaderboard of a broadcast',
    description: 'Get the team leaderboard of a broadcast tournament, if available.\n',
    successDescription: 'The team leaderboard',
  })
  .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
  .output(v.array(BroadcastTeamLeaderboardEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBroadcastBroadcastTournamentIdEdit = os
  .route({
    method: 'POST',
    path: '/broadcast/{broadcastTournamentId}/edit',
    tags: ['Broadcasts'],
    summary: 'Update your broadcast tournament',
    description:
      'Update information about a broadcast tournament that you created.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\n',
    successDescription: 'The broadcast tournament was successfully edited.',
  })
  .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
  .output(OkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBroadcastBroadcastTournamentIdNew = os
  .route({
    method: 'POST',
    path: '/broadcast/{broadcastTournamentId}/new',
    tags: ['Broadcasts'],
    summary: 'Create a broadcast round',
    description:
      'Create a new broadcast round to relay external games.\nThis endpoint accepts the same form data as the web form.\n\nChoose one between `syncUrl`, `syncUrls`, `syncIds` and `syncUsers`, if it is missing, the broadcast needs to be fed by [pushing PGN to it](#tag/broadcasts/POST/api/broadcast/round/{broadcastRoundId}/push)\n',
    successDescription: 'The broadcast round was successfully created.',
  })
  .input(v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) }))
  .output(BroadcastRoundNewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBroadcastRoundBroadcastRoundIdEdit = os
  .route({
    method: 'POST',
    path: '/broadcast/round/{broadcastRoundId}/edit',
    tags: ['Broadcasts'],
    summary: 'Update a broadcast round',
    description:
      'Update information about a broadcast round.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\nFor instance, if you omit `startDate`, then any pre-existing start date will be removed.\n',
    successDescription: 'The broadcast round was successfully edited.',
  })
  .input(
    v.object({
      broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
      patch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(BroadcastRoundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
