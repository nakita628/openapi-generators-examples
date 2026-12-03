import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LorDeckV1DeckDtoSchema,
  LorDeckV1NewDeckDtoSchema,
  LorInventoryV1CardDtoSchema,
  LorMatchV1MatchDtoSchema,
  LorRankedV1LeaderboardDtoSchema,
  LorStatusV1PlatformDataDtoSchema,
} from '../components'

export const getLorDeckV1DecksMe = os
  .route({
    method: 'GET',
    path: '/lor/deck/v1/decks/me',
    tags: ['lor-deck-v1'],
    summary: "Get a list of the calling user's decks.",
    description: "Get a list of the calling user's decks.",
    successDescription: 'Success',
  })
  .output(type(LorDeckV1DeckDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLorDeckV1DecksMe = os
  .route({
    method: 'POST',
    path: '/lor/deck/v1/decks/me',
    tags: ['lor-deck-v1'],
    summary: 'Create a new deck for the calling user.',
    description: 'Create a new deck for the calling user.',
    successDescription: 'Success',
  })
  .input(LorDeckV1NewDeckDtoSchema)
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLorInventoryV1CardsMe = os
  .route({
    method: 'GET',
    path: '/lor/inventory/v1/cards/me',
    tags: ['lor-inventory-v1'],
    summary: 'Return a list of cards owned by the calling user.',
    description: 'Return a list of cards owned by the calling user.',
    successDescription: 'Success',
  })
  .output(type(LorInventoryV1CardDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLorMatchV1MatchesByPuuidPuuidIds = os
  .route({
    method: 'GET',
    path: '/lor/match/v1/matches/by-puuid/{puuid}/ids',
    tags: ['lor-match-v1'],
    summary: 'Get a list of match ids by PUUID',
    description: 'Get a list of match ids by PUUID',
    successDescription: 'Success',
  })
  .input(type({ puuid: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLorMatchV1MatchesMatchId = os
  .route({
    method: 'GET',
    path: '/lor/match/v1/matches/{matchId}',
    tags: ['lor-match-v1'],
    summary: 'Get match by id',
    description: 'Get match by id',
    successDescription: 'Success',
  })
  .input(type({ matchId: type('string') }))
  .output(LorMatchV1MatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLorRankedV1Leaderboards = os
  .route({
    method: 'GET',
    path: '/lor/ranked/v1/leaderboards',
    tags: ['lor-ranked-v1'],
    summary: 'Get the players in Master tier.',
    description: 'Get the players in Master tier.',
    successDescription: 'Success',
  })
  .output(LorRankedV1LeaderboardDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLorStatusV1PlatformData = os
  .route({
    method: 'GET',
    path: '/lor/status/v1/platform-data',
    tags: ['lor-status-v1'],
    summary: 'Get Legends of Runeterra status for the given platform.',
    description: 'Get Legends of Runeterra status for the given platform.',
    successDescription: 'Success',
  })
  .output(LorStatusV1PlatformDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
