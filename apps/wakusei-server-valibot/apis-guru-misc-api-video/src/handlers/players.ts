import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sortBy: v.optional(v.picklist(['createdAt', 'updatedAt'])),
      sortOrder: v.optional(v.picklist(['asc', 'desc'])),
      currentPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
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
  .input(v.object({ playerId: v.string() }))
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
  .input(v.object({ playerId: v.string() }))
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
  .input(v.object({ playerId: v.string() }))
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
  .input(v.object({ playerId: v.string() }))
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
  .input(v.object({ playerId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
