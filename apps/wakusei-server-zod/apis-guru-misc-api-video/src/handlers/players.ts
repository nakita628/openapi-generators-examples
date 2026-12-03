import { os } from '@orpc/server'
import * as z from 'zod'
import { PlayerCreationPayloadSchema, PlayerSchema, PlayersListResponseSchema } from '../components'

export const getPlayers = os
  .route({
    method: 'GET',
    path: '/players',
    tags: ['Players'],
    summary: 'List all players',
    description:
      'Retrieve a list of all the players you created, as well as details about each one.\nTutorials that use the [player endpoint](https://api.video/blog/endpoints/player).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sortBy: z.enum(['createdAt', 'updatedAt']).exactOptional(),
      sortOrder: z.enum(['asc', 'desc']).exactOptional(),
      currentPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(PlayersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlayers = os
  .route({
    method: 'POST',
    path: '/players',
    tags: ['Players'],
    summary: 'Create a player',
    description: 'Create a player for your video, and customise it.',
    successStatus: 201,
  })
  .input(PlayerCreationPayloadSchema)
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayersPlayerId = os
  .route({
    method: 'GET',
    path: '/players/{playerId}',
    tags: ['Players'],
    summary: 'Show a player',
    description: 'Use a player ID to retrieve details about the player and display it for viewers.',
    successDescription: 'Success',
  })
  .input(z.object({ playerId: z.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlayersPlayerId = os
  .route({
    method: 'DELETE',
    path: '/players/{playerId}',
    tags: ['Players'],
    summary: 'Delete a player',
    description:
      'Delete a player if you no longer need it. You can delete any player that you have the player ID for.',
    successStatus: 204,
  })
  .input(z.object({ playerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlayersPlayerId = os
  .route({
    method: 'PATCH',
    path: '/players/{playerId}',
    tags: ['Players'],
    summary: 'Update a player',
    description:
      'Use a player ID to update specific details for a player. NOTE: It may take up to 10 min before the new player configuration is available from our CDN.',
    successDescription: 'Success',
  })
  .input(z.object({ playerId: z.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlayersPlayerIdLogo = os
  .route({
    method: 'POST',
    path: '/players/{playerId}/logo',
    tags: ['Players'],
    summary: 'Upload a logo',
    description:
      'The uploaded image maximum size should be 200x100 and its weight should be 200KB.  It will be scaled down to 30px height and converted to PNG to be displayed in the player.',
    successStatus: 201,
  })
  .input(z.object({ playerId: z.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlayersPlayerIdLogo = os
  .route({
    method: 'DELETE',
    path: '/players/{playerId}/logo',
    tags: ['Players'],
    summary: 'Delete logo',
    successStatus: 204,
  })
  .input(z.object({ playerId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
