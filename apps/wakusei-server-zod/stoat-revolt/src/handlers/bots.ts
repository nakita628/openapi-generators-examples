import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BotWithUserResponseSchema,
  DataCreateBotSchema,
  DiscoverRequestSchema,
  FetchBotResponseSchema,
  FieldsBotSchema,
  IdSchema,
  OwnedBotsResponseSchema,
  PublicBotSchema,
} from '../components'

export const postBotsCreate = os
  .route({
    method: 'POST',
    path: '/bots/create',
    tags: ['Bots'],
    summary: 'Create Bot',
    description: 'Create a new Revolt bot.',
  })
  .input(DataCreateBotSchema)
  .output(BotWithUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsTargetInvite = os
  .route({
    method: 'GET',
    path: '/bots/{target}/invite',
    tags: ['Bots'],
    summary: 'Fetch Public Bot',
    description: 'Fetch details of a public (or owned) bot by its id.',
  })
  .input(z.object({ target: IdSchema }))
  .output(PublicBotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsTargetInvite = os
  .route({
    method: 'POST',
    path: '/bots/{target}/invite',
    tags: ['Bots'],
    summary: 'Invite Bot',
    description: 'Invite a bot to a server or group by its id.`',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      target: IdSchema,
      permissions: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotId = os
  .route({
    method: 'GET',
    path: '/bots/{bot_id}',
    tags: ['Bots'],
    summary: 'Fetch Bot',
    description: 'Fetch details of a bot you own by its id.',
  })
  .input(z.object({ bot_id: IdSchema }))
  .output(FetchBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotId = os
  .route({
    method: 'DELETE',
    path: '/bots/{bot_id}',
    tags: ['Bots'],
    summary: 'Delete Bot',
    description: 'Delete a bot by its id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ bot_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBotsBotId = os
  .route({
    method: 'PATCH',
    path: '/bots/{bot_id}',
    tags: ['Bots'],
    summary: 'Edit Bot',
    description: 'Edit bot details by its id.',
  })
  .input(
    z.object({
      bot_id: IdSchema,
      name: z
        .string()
        .regex(/^(\p{L}|[\d_.-])+$/u)
        .min(2)
        .max(32)
        .nullable()
        .meta({ description: 'Bot username' })
        .exactOptional(),
      public: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether the bot can be added by anyone' })
        .exactOptional(),
      default_permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({
          description: 'The permissions the bot will ask to have upon being invited to a server,',
        })
        .exactOptional(),
      analytics: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        })
        .exactOptional(),
      interactions_url: z
        .string()
        .min(1)
        .max(2048)
        .nullable()
        .meta({ description: 'Interactions URL' })
        .exactOptional(),
      remove: z
        .array(FieldsBotSchema)
        .default([])
        .meta({ description: 'Fields to remove from bot object' })
        .exactOptional(),
    }),
  )
  .output(BotWithUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsMe = os
  .route({
    method: 'GET',
    path: '/bots/@me',
    tags: ['Bots'],
    summary: 'Fetch Owned Bots',
    description: 'Fetch all of the bots that you have control over.',
  })
  .output(OwnedBotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdDiscover = os
  .route({
    method: 'GET',
    path: '/bots/{bot_id}/discover',
    tags: ['Discover'],
    summary: 'Get Discover request status',
    description:
      'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
  })
  .input(z.object({ bot_id: IdSchema }))
  .output(DiscoverRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdDiscover = os
  .route({
    method: 'PUT',
    path: '/bots/{bot_id}/discover',
    tags: ['Discover'],
    summary: 'Add bot to Discover',
    description:
      'This puts your bot into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ bot_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdDiscover = os
  .route({
    method: 'DELETE',
    path: '/bots/{bot_id}/discover',
    tags: ['Discover'],
    summary: 'Delete Discover request',
    description:
      'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ bot_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
